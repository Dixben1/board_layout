// ==========================================
// 1. VARIABLES GLOBALES (PORTAPAPELES E HISTORIAL)
// ==========================================
let _clipboard = null;
const PROPS_TO_COPY = ['customType', 'customName', 'conjunto', 'numero', 'isComponent', 'physicalData', 'orientation', 'isRailLabel'];

let undoStack = [];
let redoStack = [];
let isRestoringHistory = false;

// ==========================================
// 2. FUNCIONES DE DESHACER / REHACER
// ==========================================
function saveHistory() {
    if (isRestoringHistory) return;
    let currentState = JSON.stringify(canvas.toJSON(PROPS_TO_COPY));
    // Evitamos guardar estados repetidos
    if (undoStack.length > 0 && undoStack[undoStack.length - 1] === currentState) return;

    undoStack.push(currentState);
    redoStack = []; 
    if (undoStack.length > 30) undoStack.shift(); // Límite de 30 pasos
}

function reconectarRieles() {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel');
    let componentes = canvas.getObjects().filter(o => o.isComponent);
    
    componentes.forEach(comp => {
        if (comp.customType !== 'puente' && comp.customType !== 'peine') {
            for (let r of rieles) {
                if (comp.top + comp.height/2 > r.top - 20 && comp.top + comp.height/2 < r.top + r.height + 20) { comp.riel = r; break; }
            }
        }
        // Restaurar la referencia visual del texto editable
        if (comp.type === 'group') {
            comp.getObjects().forEach(subObj => { if (subObj.type === 'text' && (subObj.text === comp.customName || subObj.text === comp.conjunto)) comp.textLabelRef = subObj; });
        }
    });
    
    // Actualizamos las etiquetas azules de RH1, RH2...
    if (typeof actualizarEtiquetasRieles === 'function') actualizarEtiquetasRieles();
}

// ==========================================
// 3. ENLACES AL OBJETO WINDOW (PARA EL HTML)
// ==========================================
window.setMode = setMode;
window.exportarAImagen = exportarAImagen;
window.addTerminal = addTerminal;
window.addRelay = addRelay;
window.addBreaker = addBreaker;
window.addSupresor = addSupresor;
window.addSwitch = addSwitch;
window.addConverter = addConverter;
window.addPowerSupply = addPowerSupply;
window.addPuente = addPuente;
window.addPeine = addPeine;
window.deleteSelected = deleteSelected;
window.toggleCanvasTheme = toggleCanvasTheme;
window.applyDimensionProperties = applyDimensionProperties;
window.applyManualProperties = applyManualProperties;
window.applyName = applyName;
window.guardarProyecto = guardarProyecto;
window.cargarProyecto = cargarProyecto;
window.exportarBOM = exportarBOM;
window.exportarDekafix = exportarDekafix;
window.toggleShortcuts = toggleShortcuts;
window.sendToBack = sendToBack;
window.bringToFront = bringToFront;
window.generarHuecosEstructura = generarHuecosEstructura;
window.addClimateControl = addClimateControl;
window.addController = addController;
// Si estás usando módulos estrictos, asegúrate de exponerla globalmente:
window.toggleSidebar = toggleSidebar;
window.togglePropertiesPanel = togglePropertiesPanel;
window.toggleWiringPanel = toggleWiringPanel;
window.toggleTapasCanaletas = toggleTapasCanaletas;

// ==========================================
// 4. INICIALIZACIÓN Y EVENTOS DEL LIENZO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    inicializarCanvas();
    saveHistory(); // Guardar el estado inicial (lienzo vacío)

    // --- CONTROL Y FILTRADO DE SELECCIONES MÚLTIPLES ---
    function filtrarSeleccionSegura(e) {
        let sel = e.target;
        if (sel && sel.type === 'activeSelection') {
            
            // 1. FILTRO ESTRICTO: Expulsar objetos bloqueados y el Eje 0,0
            let objetosInvalidos = sel.getObjects().filter(o => o.selectable === false || o.evented === false || o.isSystemAxis);
            
            if (objetosInvalidos.length > 0) {
                objetosInvalidos.forEach(obj => {
                    sel.removeWithUpdate(obj); // Lo expulsa dinámicamente de la caja
                });
                
                // Si la selección se quedó vacía, la descartamos
                if (sel.getObjects().length === 0) {
                    canvas.discardActiveObject();
                }
                // Forzamos el repintado para borrar la caja selectora "fantasma"
                canvas.requestRenderAll(); 
            }

            // 2. BLOQUEO DE DEFORMACIÓN...
            if (canvas.getActiveObject() && canvas.getActiveObject().type === 'activeSelection') {
                canvas.getActiveObject().setControlsVisibility({
                    mt: false, mb: false, ml: false, mr: false,
                    tl: false, tr: false, bl: false, br: false, mtr: false
                });
                canvas.getActiveObject().lockScalingX = true;
                canvas.getActiveObject().lockScalingY = true;
            }
        }
        if (typeof updateProps === 'function') updateProps();
    }

    // Aplicar el filtro tanto al crear la caja como al arrastrarla (actualizarla)
    canvas.on('selection:created', filtrarSeleccionSegura); 
    canvas.on('selection:updated', filtrarSeleccionSegura); 
    canvas.on('selection:cleared', function() { if (typeof updateProps === 'function') updateProps(); });


    // --- NUEVO: GESTIÓN DE RIEL ACTIVO AL SELECCIONAR ---
    function actualizarRielActivo() {
        let sel = canvas.getActiveObject();
        // Si haces clic directo en el riel
        if (sel && sel.customType === 'riel') {
            if (typeof setRielActivo === 'function') setRielActivo(sel);
        } 
        // Magia: Si haces clic en un equipo, su riel se vuelve el Riel Activo
        else if (sel && sel.isComponent && sel.riel) {
            if (typeof setRielActivo === 'function') setRielActivo(sel.riel);
        }
    }
    
    canvas.on('selection:created', actualizarRielActivo);
    canvas.on('selection:updated', actualizarRielActivo);

    // --- EVENTOS DEL RATÓN (CLIC) ---
    canvas.on('mouse:down', function(opt) {
        var evt = opt.e;
        if (AppState.currentMode === 'pan') {
            this.isDragging = true;
            this.selection = false;
            this.lastPosX = evt.clientX;
            this.lastPosY = evt.clientY;
            this.defaultCursor = 'grabbing';
        }
        let pointer = canvas.getPointer(opt.e);
        if (AppState.currentMode === 'draw-rail' || AppState.currentMode === 'draw-duct') {
            iniciarDibujoEstructura(pointer);
        }
    });

    canvas.on('mouse:move', function(o){
        if (AppState.isDrawing && AppState.tempDrawingObj) {
            let pointer = canvas.getPointer(o.e);
            actualizarDibujoEstructura(pointer);
        }
    });

    canvas.on('mouse:up', function(o){
        if (AppState.isDrawing && AppState.tempDrawingObj) {
            finalizarDibujoEstructura(); // Ya incluye saveHistory() internamente
        }
    });

    // --- EVENTOS AL ARRASTRAR OBJETOS ---
    canvas.on('object:moving', function(e) {
        let obj = e.target;
        
        // Snap-to-Grid (5mm = 25px)
        const snapGrid = 25; 
        obj.set({
            left: Math.round(obj.left / snapGrid) * snapGrid,
            top: Math.round(obj.top / snapGrid) * snapGrid
        });

        // 1. NUEVO: Crear rectángulo rojo de colisión si no existe en el lienzo
        if (!canvas.collisionRect) {
            canvas.collisionRect = new fabric.Rect({
                fill: 'rgba(239, 68, 68, 0.5)', // Rojo semitransparente
                selectable: false,
                evented: false, // Permite que el mouse lo atraviese sin soltar el equipo
                originX: 'left',
                originY: 'top'
            });
            canvas.add(canvas.collisionRect);
        }

        // 2. Prevención de Colisiones Visuales (Lógica Actualizada)
        if (obj.isComponent && obj.customType !== 'puente' && obj.customType !== 'peine') {
            if (obj.lastSafeLeft === undefined) { obj.lastSafeLeft = obj.left; obj.lastSafeTop = obj.top; }
            
            obj.setCoords();
            let colisionComponente = false;
            let sobreRiel = false;

            canvas.getObjects().forEach(other => {
                // Ignoramos el choque consigo mismo o con el cuadro rojo virtual
                if (other === obj || other === canvas.collisionRect) return; 
                
                if (other.isComponent && other.customType !== 'puente' && other.customType !== 'peine' && obj.intersectsWithObject(other)) colisionComponente = true;
                if (other.customType === 'riel' && obj.intersectsWithObject(other)) sobreRiel = true;
            });

            if (colisionComponente) {
                obj.set('opacity', 0.4); // Mantiene tu transparencia original
                
                // Mostrar y posicionar el cuadro rojo exactamente sobre el equipo
                canvas.collisionRect.set({
                    left: obj.left,
                    top: obj.top,
                    width: obj.width * obj.scaleX,
                    height: obj.height * obj.scaleY,
                    angle: obj.angle,
                    visible: true
                });
                canvas.collisionRect.bringToFront();
            } else {
                canvas.collisionRect.set({ visible: false }); // Ocultar si no hay colisión
                
                if (!sobreRiel) obj.set('opacity', 0.7);
                else obj.set('opacity', 1);
            }
        }

        // 1. LÓGICA DE CONFIGURACIÓN E INICIALIZACIÓN PARA EL RIEL
        if (obj.customType === 'riel') {
            // Si es el primer movimiento de este arrastre, memorizamos los offsets relativos
            if (!obj.isDraggingRail) {
                obj.isDraggingRail = true;
                
                let attached = canvas.getObjects().filter(o => o.isComponent && o.riel === obj);
                attached.forEach(comp => {
                    // Guardamos la distancia exacta en píxeles desde el inicio del riel al componente
                    comp.relativeOffsetX = comp.left - obj.left;
                    comp.relativeOffsetY = comp.top - obj.top;
                });
            }

            // 2. APLICAR SNAP-TO-GRID AL RIEL (Ajuste de 25px)
            const snapGrid = 25; 
            obj.set({
                left: Math.round(obj.left / snapGrid) * snapGrid,
                top: Math.round(obj.top / snapGrid) * snapGrid
            });

            // 3. MOVER COMPONENTES EN SINCRONIZACIÓN PERFECTA (Sincro Absoluta)
            let attached = canvas.getObjects().filter(o => o.isComponent && o.riel === obj);
            attached.forEach(comp => {
                if (comp.relativeOffsetX !== undefined) {
                    let oldLeft = comp.left;
                    let oldTop = comp.top;

                    // Posicionamiento matemático directo basado en el riel snapped
                    comp.set({
                        left: obj.left + comp.relativeOffsetX,
                        top: obj.top + comp.relativeOffsetY
                    });
                    comp.setCoords(); 

                    // Calcular el desplazamiento neto de este componente para arrastrar a sus hijos (Plug-ins)
                    let cDx = comp.left - oldLeft;
                    let cDy = comp.top - oldTop;
                    
                    let plugins = canvas.getObjects().filter(p => p.parentPLC === comp && p.riel !== obj);
                    plugins.forEach(p => {
                        p.set({ left: p.left + cDx, top: p.top + cDy });
                        p.setCoords();
                    });
                }
            });

            // Mover la etiqueta azul del riel (-RH1, etc.)
            if (obj.labelRef) {
                obj.labelRef.set({ 
                    left: obj.left - 40, 
                    top: obj.top + (obj.height / 2) 
                });
                obj.labelRef.setCoords();
            }

            // ===== NUEVO: RENDERIZAR CABLES AL ARRASTRAR EL RIEL =====
            if (typeof WireManager !== 'undefined') { WireManager.renderWiresOnCanvas(); }
            
            canvas.requestRenderAll();
            return; // Finalizar ejecución para el riel
        }

        // Si lo que se mueve es un componente individual (No el riel completo)
        if (obj.isComponent && obj.customType !== 'riel') {
            
            // 1. Inicializar posiciones anteriores en el primer movimiento del arrastre
            if (obj.lastLeft === undefined) {
                obj.lastLeft = obj.left;
                obj.lastTop = obj.top;
            }

            // 2. Calcular el diferencial (delta) de este frame de movimiento
            let dx = obj.left - obj.lastLeft;
            let dy = obj.top - obj.lastTop;

            // 3. NUEVO: Si arrastramos un PLC base, sus módulos acoplados lo siguen intactos
            let expansions = canvas.getObjects().filter(p => p.parentPLC === obj);
            expansions.forEach(exp => {
                exp.set({
                    left: exp.left + dx,
                    top: exp.top + dy
                });
                exp.setCoords(); // Actualiza caja de colisiones de la expansión
            });

            // 4. Guardar la posición actual para el cálculo del siguiente diferencial
            obj.lastLeft = obj.left;
            obj.lastTop = obj.top;
        }

        // ===== NUEVO: RENDERIZAR CABLES AL ARRASTRAR EQUIPOS SUELTOS =====
        if (typeof WireManager !== 'undefined') { WireManager.renderWiresOnCanvas(); }
    });

    // --- EVENTOS AL SOLTAR OBJETOS (MODIFICADOS) ---
    canvas.on('object:modified', function(e) {
        let obj = e.target;
        if (obj.isComponent) obj.set('opacity', 1); // Restaurar opacidad
        
        // NUEVO: Ocultar siempre el cuadro rojo al soltar el componente
        if (canvas.collisionRect) {
            canvas.collisionRect.set({ visible: false });
        }

        // Recálculo paramétrico de Rieles/Canaletas al estirar
        if (obj.customType === 'riel' || obj.customType === 'canaleta') {
            if (obj.scaleX !== 1 || obj.scaleY !== 1) { 
                let newW = obj.width * obj.scaleX;
                let newH = obj.height * obj.scaleY;
                obj.set({ scaleX: 1, scaleY: 1 }); // Reset de escala
                if (typeof generarHuecosEstructura === 'function') generarHuecosEstructura(obj, newW, newH);
            }
            updateProps();
        }
        
        
        // Bloqueo de zona permitida para componentes
        if (obj.isComponent && obj.customType !== 'puente' && obj.customType !== 'peine' && !obj.customType.includes('2080_IF')) {
            
            // ==========================================
            // NUEVO: RESOLUCIÓN DE SUPERPOSICIONES (AUTO-DESPLAZAMIENTO A LA DERECHA)
            // ==========================================
            obj.setCoords();
            let colisionDetectada = true;
            let intentos = 0;
            
            // Usamos un bucle "while" por si al empujarlo a la derecha choca con un TERCER equipo,
            // siga empujándose en cadena hasta encontrar un hueco libre.
            while (colisionDetectada && intentos < 15) { 
                colisionDetectada = false;
                let otrosComponentes = canvas.getObjects().filter(o => 
                    o.isComponent && o !== obj && o.customType !== 'riel' && o.customType !== 'puente' && o.customType !== 'peine'
                );
                
                for (let other of otrosComponentes) {
                    if (obj.intersectsWithObject(other)) {
                        colisionDetectada = true;
                        
                        // Empujar el componente exactamente al borde derecho del equipo invadido
                        let bordeDerecho = other.left + (other.width * (other.scaleX || 1));
                        obj.set({ left: bordeDerecho });
                        obj.setCoords(); // Actualizar las coordenadas matemáticas tras empujarlo
                        break; // Romper el FOR y volver a escanear todo el riel en el WHILE
                    }
                }
                intentos++;
            }
            // ==========================================

            let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
            let attachedRail = null;
            
            obj.setCoords();
            for(let r of rieles) {
                if (obj.top + obj.height/2 > r.top - 20 && obj.top + obj.height/2 < r.top + r.height + 20 && obj.left > r.left && obj.left < r.left + r.width) { 
                    attachedRail = r; 
                    break; 
                }
            }
            
            let oldRail = obj.riel;
            if (attachedRail) {
                obj.riel = attachedRail; 
                if (typeof packRail === 'function') packRail(attachedRail);
                obj.lastSafeLeft = obj.left; 
                obj.lastSafeTop = obj.top;
                if (oldRail && oldRail !== attachedRail) { if (typeof packRail === 'function') packRail(oldRail); }
            } else {
                alert("Bloqueo de seguridad: El componente debe fijarse en un Riel DIN.");
                if (obj.lastSafeLeft !== undefined && obj.lastSafeTop !== undefined) {
                    obj.set({ left: obj.lastSafeLeft, top: obj.lastSafeTop });
                    obj.setCoords();
                    if (oldRail) { if (typeof packRail === 'function') packRail(oldRail); }
                }
            }
        } else if (obj.customType === 'riel') {
            obj.lastLeft = obj.left; 
            obj.lastTop = obj.top;
            if (typeof actualizarEtiquetasRieles === 'function') actualizarEtiquetasRieles();
        } 
       
        // NUEVO: Resetear el estado de arrastre del riel al soltarlo
        if (obj.customType === 'riel') {
            obj.isDraggingRail = false;
        }

        if (obj.isComponent) obj.set('opacity', 1); 
        
        if (canvas.collisionRect) {
            canvas.collisionRect.set({ visible: false });
        }

        if (obj.isComponent) {
            obj.lastLeft = undefined;
            obj.lastTop = undefined;
        }

        // Tu código de empaquetamiento y recálculo habitual de rieles...
        let rielesAfectados = canvas.getObjects().filter(o => o.customType === 'riel');
        rielesAfectados.forEach(r => {
            if (typeof packRail === 'function') packRail(r);
        });

        if (typeof actualizarEtiquetasRieles === 'function') actualizarEtiquetasRieles();

        // ===== NUEVO: RENDERIZAR CABLES AL SOLTAR EL CLIC =====
        if (typeof WireManager !== 'undefined') { WireManager.renderWiresOnCanvas(); }
        
        canvas.requestRenderAll();
        if (typeof saveHistory === 'function') saveHistory();

        saveHistory();
    });
});

// ==========================================
// 5. ATAJOS DE TECLADO (NAVEGACIÓN Y EDICIÓN)
// ==========================================
let isSpacePressed = false;
let preSpaceMode = 'select';
let preSpaceParams = null;

document.addEventListener('keydown', function(e) { 
    if (e.target.tagName === 'INPUT') return;

    if (e.key === 'F1') { e.preventDefault(); toggleShortcuts(); return; }

    if (e.key === 'Escape') {
        if (AppState.currentMode === 'draw-wire' && AppState.tempWire) {
            canvas.remove(AppState.tempWire);
            AppState.tempWire = null;
            AppState.wireStartNode = null;
            canvas.requestRenderAll();
        }
        setMode('select', document.getElementById('btn-select'));
        return;
    }
    
    // Barra Espaciadora (Paneo Temporal)
    if (e.code === 'Space' && !isSpacePressed) {
        e.preventDefault(); 
        isSpacePressed = true;
        preSpaceMode = AppState.currentMode;
        preSpaceParams = AppState.currentToolParams;
        setMode('pan', document.getElementById('btn-pan'));
        return;
    }

    // --- ATAJOS CON LA TECLA ALT (Insertar Equipos Rápidos) ---
    if (e.altKey) {
        switch(e.key.toLowerCase()) {
            case 't': e.preventDefault(); addTerminal('2pisos_msup'); saveHistory(); break;
            case 'q': e.preventDefault(); addBreaker('breaker_2p'); saveHistory(); break;
            case 'k': e.preventDefault(); addRelay('rele_2c_top'); saveHistory(); break;
            case 'g': e.preventDefault(); addPowerSupply('24v'); saveHistory(); break;
            case 'p': e.preventDefault(); addController('Micro850_24QWB'); saveHistory(); break; // PLC Micro850 Base
            case 's': e.preventDefault(); addSwitch('switch_5p'); saveHistory(); break; // Switch Ethernet Industrial
            case 'f': e.preventDefault(); addSupresor('supresor_norm'); saveHistory(); break;
        }
        return;
    }

    // --- ATAJOS CON LA TECLA CONTROL (Ctrl) ---
    if (e.ctrlKey) {
        switch(e.key.toLowerCase()) {
            case 's': e.preventDefault(); guardarProyecto(); break;
            case 'o': e.preventDefault(); cargarProyecto(); break;
            case 'e': e.preventDefault(); exportarAImagen(); break;
            case 'b': e.preventDefault(); exportarBOM(); break;
            case 'd': e.preventDefault(); toggleCanvasTheme(); break;
            
            // Copiar
            case 'c':
                e.preventDefault();
                let activeObject = canvas.getActiveObject();
                if (activeObject) { activeObject.clone(function(cloned) { _clipboard = cloned; }, PROPS_TO_COPY); }
                break;
            
            // Pegar
            case 'v':
                e.preventDefault();
                if (!_clipboard) return;
                _clipboard.clone(function(clonedObj) {
                    canvas.discardActiveObject();
                    clonedObj.set({ left: clonedObj.left + 50, top: clonedObj.top + 50, evented: true });
                    
                    if (clonedObj.type === 'activeSelection') {
                        clonedObj.canvas = canvas;
                        clonedObj.forEachObject(function(obj) { canvas.add(obj); });
                        clonedObj.setCoords();
                    } else {
                        canvas.add(clonedObj);
                    }
                    
                    _clipboard.top += 50; _clipboard.left += 50;
                    canvas.setActiveObject(clonedObj);
                    canvas.requestRenderAll();
                    saveHistory();
                }, PROPS_TO_COPY);
                break;

            // Deshacer (Ctrl + Z)
            case 'z':
                e.preventDefault();
                if (undoStack.length > 1) { 
                    isRestoringHistory = true;
                    redoStack.push(undoStack.pop()); 
                    let prevState = undoStack[undoStack.length - 1]; 
                    
                    canvas.clear();
                    canvas.loadFromJSON(prevState, function() {
                        reconectarRieles();
                        canvas.renderAll();
                        updateProps();
                        isRestoringHistory = false;
                    });
                }
                break;
                
            // Rehacer (Ctrl + Y)
            case 'y':
                e.preventDefault();
                if (redoStack.length > 0) {
                    isRestoringHistory = true;
                    let nextState = redoStack.pop(); 
                    undoStack.push(nextState);
                    
                    canvas.clear();
                    canvas.loadFromJSON(nextState, function() {
                        reconectarRieles();
                        canvas.renderAll();
                        updateProps();
                        isRestoringHistory = false;
                    });
                }
                break;

            case '+': 
                e.preventDefault(); 
                let zoomIn = canvas.getZoom() * 1.2;
                if(zoomIn > 5) zoomIn = 5;
                canvas.zoomToPoint({x: canvas.width/2, y: canvas.height/2}, zoomIn);
                break;
            case '-': 
                e.preventDefault(); 
                let zoomOut = canvas.getZoom() * 0.8;
                if(zoomOut < 0.2) zoomOut = 0.2;
                canvas.zoomToPoint({x: canvas.width/2, y: canvas.height/2}, zoomOut);
                break;
        }
        return;
    }

    // --- ATAJOS SENCILLOS ---
    switch(e.key.toLowerCase()) {
        case 'delete':
        case 'backspace': deleteSelected(); saveHistory(); break;
        case 'h': canvas.setViewportTransform([1, 0, 0, 1, 0, 0]); canvas.requestRenderAll(); break;
        case 'v': setMode('select', document.getElementById('btn-select')); break;
        case 'r': setMode('draw-rail', document.getElementById('btn-duct-group'), {w: 35, d: 7.5}); break;
        case 'c': setMode('draw-duct', document.getElementById('btn-duct-group'), {w: 40, d: 40}); break;
    }
});

document.addEventListener('keyup', function(e) {
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') {
        e.preventDefault();
        isSpacePressed = false;
        let targetBtn = document.getElementById(`btn-${preSpaceMode}`) || document.getElementById('btn-select');
        if (preSpaceMode.includes('draw')) targetBtn = document.getElementById('btn-duct-group');
        setMode(preSpaceMode, targetBtn, preSpaceParams);
    }
});