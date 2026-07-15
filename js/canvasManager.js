let canvas;

function inicializarCanvas() {
    const container = document.getElementById('canvas-container');
    
    // Configuración base del canvas
    canvas = new fabric.Canvas('panel-canvas', {
        width: container.clientWidth, 
        height: container.clientHeight,
        selection: true, 
        preserveObjectStacking: true 
    });

    // --- NUEVO: AUTO-RESIZE RESPONSIVO CON DEBOUNCE ---
    let resizeTimeout;
    const resizeObserver = new ResizeObserver(entries => {
        // 1. Si el panel se sigue moviendo, cancelamos el cálculo anterior
        clearTimeout(resizeTimeout);
        
        // 2. Esperamos 320ms (justo después de que termine la animación CSS de 300ms)
        resizeTimeout = setTimeout(() => {
            for (let entry of entries) {
                if (canvas.width !== entry.contentRect.width || canvas.height !== entry.contentRect.height) {
                    canvas.setWidth(entry.contentRect.width);
                    canvas.setHeight(entry.contentRect.height);
                    canvas.calcOffset(); 
                    if (typeof WireManager !== 'undefined') WireManager.renderWiresOnCanvas(); 
                    canvas.requestRenderAll();
                }
            }
        }, 320); 
    });
    resizeObserver.observe(container);

    // --- DIBUJAR ORIGEN DE COORDENADAS (0,0) ---
    let cx = canvas.width / 2;
    let cy = canvas.height / 2;
    
    let centerV = new fabric.Line([cx, cy - 20, cx, cy + 20], { stroke: '#ef4444', strokeWidth: 1.5, selectable: false, evented: false, excludeFromExport: true});
    let centerH = new fabric.Line([cx - 20, cy, cx + 20, cy], { stroke: '#ef4444', strokeWidth: 1.5, selectable: false, evented: false, excludeFromExport: true });
    let originText = new fabric.Text("(0,0)", { left: cx + 5, top: cy + 5, fontSize: 10, fill: '#ef4444', selectable: false, evented: false, excludeFromExport: true});
    
    canvas.add(centerV, centerH, originText);

    configurarEventosInteraccion();
    return canvas;
}

function configurarEventosInteraccion() {
    // Zoom con la rueda del ratón
    canvas.on('mouse:wheel', function(opt) {
        let delta = opt.e.deltaY;
        let zoom = canvas.getZoom();
        zoom *= 0.999 ** delta;
        if (zoom > 5) zoom = 5;      
        if (zoom < 0.2) zoom = 0.2;  
        canvas.zoomToPoint({ x: opt.e.offsetX, y: opt.e.offsetY }, zoom);
        opt.e.preventDefault();
        opt.e.stopPropagation();
    });

    // Inicio del arrastre (Pan)
    canvas.on('mouse:down', function(opt) {
        if (AppState.currentMode === 'draw-wire') {
            let pointer = canvas.getPointer(opt.e);
            let targetGroup = canvas.findTarget(opt.e, false);

            if (targetGroup && targetGroup.isComponent) {
                let closestNode = getClosestTerminal(targetGroup, pointer);
                if (closestNode) {
                    if (!AppState.wireStartNode) {
                        // PRIMER CLIC: Dibuja cable punteado siguiendo el ratón
                        AppState.wireStartNode = { group: targetGroup, ...closestNode };
                        let colorC = document.getElementById('wire-color') ? document.getElementById('wire-color').value : '#3b82f6';
                        
                        AppState.tempWire = new fabric.Line([closestNode.absPos.x, closestNode.absPos.y, pointer.x, pointer.y], {
                            stroke: colorC, strokeWidth: 2, selectable: false, evented: false, strokeDashArray: [5, 5]
                        });
                        canvas.add(AppState.tempWire);
                    } else {
                        // SEGUNDO CLIC: Cierra el circuito
                        let origEq = AppState.wireStartNode.group.customName || AppState.wireStartNode.group.conjunto;
                        let destEq = targetGroup.customName || targetGroup.conjunto;
                        
                        let color = document.getElementById('wire-color') ? document.getElementById('wire-color').value : '#3b82f6';
                        let gauge = document.getElementById('wire-gauge') ? document.getElementById('wire-gauge').value : '1.0';

                        // Ejecutamos la conexión maestra de WireManager
                        WireManager.addConnection(origEq, AppState.wireStartNode.visualName, destEq, closestNode.visualName, color, gauge);

                        // Limpiamos el cable temporal de la memoria
                        canvas.remove(AppState.tempWire);
                        AppState.tempWire = null; AppState.wireStartNode = null;
                    }
                }
            } else if (AppState.wireStartNode) {
                 // Clic en el vacío: abortar
                 canvas.remove(AppState.tempWire);
                 AppState.tempWire = null; AppState.wireStartNode = null;
                 canvas.requestRenderAll();
            }
            return; // Bloquea los demás eventos de paneo
        }
        let evt = opt.e;
        if (AppState.currentMode === 'pan' || evt.altKey) {
            this.isDragging = true;
            this.selection = false;
            this.lastPosX = evt.clientX;
            this.lastPosY = evt.clientY;
            this.defaultCursor = 'grabbing';
        }
    });

    // Movimiento durante el arrastre
    canvas.on('mouse:move', function(opt) {
        if (AppState.currentMode === 'draw-wire' && AppState.tempWire) {
            let pointer = canvas.getPointer(opt.e);
            AppState.tempWire.set({ x2: pointer.x, y2: pointer.y });
            canvas.requestRenderAll();
        }
        if (this.isDragging) {
            let e = opt.e;
            let vpt = this.viewportTransform;
            vpt[4] += e.clientX - this.lastPosX;
            vpt[5] += e.clientY - this.lastPosY;
            this.requestRenderAll();
            this.lastPosX = e.clientX;
            this.lastPosY = e.clientY;
        }
    });

    // Fin del arrastre
    canvas.on('mouse:up', function(opt) {
        this.setViewportTransform(this.viewportTransform);
        this.isDragging = false;
        this.selection = (AppState.currentMode === 'select');
        if (AppState.currentMode === 'pan') this.defaultCursor = 'grab';
    });
}

// Detecta matemáticamente qué tornillo está más cerca del clic del usuario (Versión Mejorada)
function getClosestTerminal(group, pointer) {
    let closest = null;
    let minDist = Infinity;
    let finalRef = null;
    let finalVisualName = null;
    let finalPos = null;

    // ==========================================
    // 1. MÉTODO EXACTO (Para Borneras y PLCs con nodos definidos)
    // ==========================================
    let nodes = group.getObjects().filter(o => o.isConnectionNode);
    if (nodes.length > 0) {
        nodes.forEach(n => {
            let ref = n.logicalRef || n.logicalName;
            let absPos = WireManager.getTerminalAbsolutePosition(group, ref);
            if(absPos) {
                let dist = Math.hypot(absPos.x - pointer.x, absPos.y - pointer.y);
                if (dist < minDist) { minDist = dist; closest = n; finalRef = ref; finalPos = absPos; }
            }
        });
        if (minDist < 25 && closest) {
            let labelObj = group.getObjects().find(o => o.isNodeLabel && (o.logicalRef === finalRef || o.logicalName === finalRef));
            finalVisualName = labelObj && labelObj.text !== "" ? labelObj.text : finalRef;
            return { ref: finalRef, visualName: finalVisualName, absPos: finalPos };
        }
    }

    // ==========================================
    // 2. MÉTODO GENÉRICO (Para Relés, Switches, Breakers, Fuentes, etc.)
    // ==========================================
    // Escaneamos todos los textos del componente que parecen etiquetas de bornes (Ej. "A1", "13", "L1")
    let texts = group.getObjects().filter(o => o.type === 'text' || o.type === 'i-text');
    
    texts.forEach(txt => {
        let ref = txt.text ? txt.text.trim() : null;
        
        // Ignoramos el nombre del equipo (Ej. "KA1" o "SW1") o textos decorativos muy largos
        if (!ref || ref === group.customName || ref === group.conjunto || ref.length > 5) return;

        // Le preguntamos al WireManager dónde está exactamente este tornillo
        let absPos = WireManager.getTerminalAbsolutePosition(group, ref);
        if (absPos) {
            let dist = Math.hypot(absPos.x - pointer.x, absPos.y - pointer.y);
            if (dist < minDist) {
                minDist = dist;
                closest = txt;
                finalRef = ref;
                finalVisualName = ref; // En componentes genéricos, el visual es el mismo
                finalPos = absPos;
            }
        }
    });

    // Usamos una tolerancia de 35px para que sea muy cómodo atrapar el clic
    if (minDist < 35 && closest) {
        return { ref: finalRef, visualName: finalVisualName, absPos: finalPos };
    }

    return null; // Si hace clic muy lejos de cualquier tornillo
}