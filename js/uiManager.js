// ==========================================
// GESTIÓN DE LA INTERFAZ DE USUARIO (UI)
// ==========================================

function setMode(modeName, btnElement, params = null) {
    AppState.currentMode = modeName;
    AppState.currentToolParams = params;
    AppState.isDrawing = false;
    
    if (AppState.tempDrawingObj) {
        canvas.remove(AppState.tempDrawingObj);
        AppState.tempDrawingObj = null;
    }

    // 1. Limpiar todos los botones (Soluciona el problema de los 2 botones resaltados)
    document.querySelectorAll('.tool-btn').forEach(btn => {
        btn.classList.remove('active', 'bg-blue-100', 'border-blue-500', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
        if (btn.id === 'btn-pan' || btn.id === 'btn-select') {
            btn.classList.add('bg-white', 'text-gray-700', 'dark:bg-slate-800', 'dark:text-gray-300');
        }
    });

    // 2. Encender solo el botón actual
    if (btnElement) {
        btnElement.classList.remove('bg-white', 'text-gray-700', 'dark:bg-slate-800', 'dark:text-gray-300');
        btnElement.classList.add('active', 'bg-blue-100', 'border-blue-500', 'text-blue-700', 'dark:bg-blue-900', 'dark:text-blue-300');
    }

    // 3. ACTUALIZAR TEXTOS DEL PANEL SUPERIOR Y CONSEJOS (Soluciona los textos estáticos)
    let modeDisplayText = document.getElementById('current-mode-display');
    let hintDisplay = document.getElementById('mode-hint-display');

    if (modeDisplayText && hintDisplay) {
        let label = "Desconocido";
        let icon = "info";
        let hint = "";

        if (modeName === 'select') {
            label = "Selección";
            icon = "mouse-pointer-2";
            hint = "Arrastra para seleccionar (Atajo: V | Mantén 'Espacio' para Mover)";
        } else if (modeName === 'pan') {
            label = "Mover Vista";
            icon = "hand";
            hint = "Arrastra para mover el lienzo (Atajo: Mantén presionado 'Espacio')";
        } else if (modeName === 'draw-rail') {
            label = "Estructura (Riel)";
            icon = "layout-template";
            hint = "Haz clic y arrastra para dibujar el Riel DIN (Atajo: R)";
        } else if (modeName === 'draw-duct') {
            label = "Estructura (Canaleta)";
            icon = "layout-template";
            hint = "Haz clic y arrastra para dibujar la Canaleta (Atajo: C)";
        } else if (modeName === 'draw-wire') {
            label = "Cableado Manual";
            icon = "pen-tool";
            hint = "Haz clic en un tornillo de origen y luego en el de destino. Presiona ESC para cancelar.";
        }

        modeDisplayText.innerText = label;
        hintDisplay.innerHTML = `<i data-lucide="${icon}" class="w-3 h-3"></i> <span>${hint}</span>`;
        if (typeof lucide !== 'undefined') lucide.createIcons(); // Recargar el ícono correspondiente
    }

    // 4. Configurar el comportamiento del Canvas
    if (modeName === 'pan') {
        canvas.isDrawingMode = false;
        canvas.selection = false;
        canvas.forEachObject(o => o.selectable = false);
        canvas.defaultCursor = 'grab';
    } else if (modeName === 'select') {
        canvas.isDrawingMode = false;
        canvas.selection = true;
        canvas.forEachObject(o => o.selectable = true);
        canvas.defaultCursor = 'default';
    } else if (modeName === 'draw-wire') {
        canvas.isDrawingMode = false;
        canvas.selection = false;
        canvas.forEachObject(o => o.selectable = false);
        canvas.defaultCursor = 'crosshair';
    } else {
        canvas.isDrawingMode = false;
        canvas.selection = false;
        canvas.forEachObject(o => o.selectable = false);
        canvas.defaultCursor = 'crosshair';
    }
    
    canvas.requestRenderAll();
}

// ==========================================
// PANEL DE PROPIEDADES DINÁMICO
// ==========================================

function updateProps() {
    let activeObj = canvas.getActiveObject();
    
    let propForm = document.getElementById('prop-form');
    let noSelMsg = document.getElementById('no-selection-msg');
    let propWrapper = document.getElementById('properties-wrapper'); // NUEVO ENVOLTORIO

    // 1. Ocultar todos los sub-paneles primero para limpiar
    const paneles = [
        'prop-dim-fields', 'prop-rele-fields', 'prop-breaker-fields', 
        'prop-switch-fields', 'prop-converter-fields', 'prop-power-fields', 
        'prop-climate-fields', 'prop-controller-fields', 'prop-bornera-fields', 'prop-supresor-fields'
    ];
    paneles.forEach(id => { let el = document.getElementById(id); if (el) el.classList.add('hidden'); });

    // Si no hay nada seleccionado, contraemos el panel a la derecha
    if (!activeObj) {
        if (propWrapper) propWrapper.classList.add('-mr-64'); // Cierra el panel
        if (propForm) propForm.classList.add('hidden');
        if (noSelMsg) noSelMsg.classList.remove('hidden');
        return;
    }

    // Hay selección: Expandimos el panel automáticamente sacándole el margen negativo
    if (propWrapper) propWrapper.classList.remove('-mr-64'); 
    
    if (propForm) propForm.classList.remove('hidden');
    if (noSelMsg) noSelMsg.classList.add('hidden');

    // Mostrar el tipo técnico
    let typeInput = document.getElementById('prop-type');
    if(typeInput) typeInput.value = activeObj.customType || 'Desconocido';

    // 2. Mostrar el panel correspondiente según el tipo de objeto
    if (activeObj.customType === 'riel' || activeObj.customType === 'canaleta') {
        let panelDim = document.getElementById('prop-dim-fields');
        if (panelDim) {
            panelDim.classList.remove('hidden');
            let realLengthPx = activeObj.orientation === 'horizontal' ? activeObj.width : activeObj.height;
            document.getElementById('prop-longitud').value = (realLengthPx / PX_PER_MM).toFixed(1);
        }
    } 
    else if (activeObj.customType && activeObj.customType.startsWith('controlador')) {
        let panelCtrl = document.getElementById('prop-controller-fields');
        if (panelCtrl) {
            panelCtrl.classList.remove('hidden');
            document.getElementById('prop-controller-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType === 'termostato' || activeObj.customType === 'hidrostato') {
        let panelClima = document.getElementById('prop-climate-fields');
        if (panelClima) {
            panelClima.classList.remove('hidden');
            document.getElementById('prop-climate-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType && activeObj.customType.startsWith('rele')) {
        let panelRele = document.getElementById('prop-rele-fields');
        if (panelRele) {
            panelRele.classList.remove('hidden');
            document.getElementById('prop-rele-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType && activeObj.customType.startsWith('breaker')) {
        let panelBreaker = document.getElementById('prop-breaker-fields');
        if (panelBreaker) {
            panelBreaker.classList.remove('hidden');
            document.getElementById('prop-breaker-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType && activeObj.customType.startsWith('switch')) {
        let panelSwitch = document.getElementById('prop-switch-fields');
        if (panelSwitch) {
            panelSwitch.classList.remove('hidden');
            document.getElementById('prop-switch-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType && activeObj.customType.startsWith('converter')) {
        let panelConverter = document.getElementById('prop-converter-fields');
        if (panelConverter) {
            panelConverter.classList.remove('hidden');
            document.getElementById('prop-converter-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType && activeObj.customType.startsWith('power')) {
        let panelPower = document.getElementById('prop-power-fields');
        if (panelPower) {
            panelPower.classList.remove('hidden');
            document.getElementById('prop-power-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType && activeObj.customType.startsWith('supresor')) {
        let panelSupresor = document.getElementById('prop-supresor-fields');
        if (panelSupresor) {
            panelSupresor.classList.remove('hidden');
            document.getElementById('prop-supresor-name').value = activeObj.customName.includes('?') ? "" : activeObj.customName;
        }
    }
    else if (activeObj.customType && activeObj.customType.startsWith('bornera_tope_inicio')) {
        let panelBornera = document.getElementById('prop-bornera-fields');
        if (panelBornera) {
            panelBornera.classList.remove('hidden');
            document.getElementById('prop-conjunto').value = activeObj.conjunto || "";
            document.getElementById('prop-numero').value = activeObj.numero || "";
        }
    }
}

// ==========================================
// APLICACIÓN DE CAMBIOS DESDE EL PANEL
// ==========================================

function applyDimensionProperties() {
    let obj = canvas.getActiveObject();
    if (!obj || (obj.customType !== 'riel' && obj.customType !== 'canaleta')) return;
    
    let val = parseFloat(document.getElementById('prop-longitud').value);
    if (isNaN(val) || val < 10) return; 
    
    let newLengthPx = val * PX_PER_MM;
    let newW = obj.orientation === 'horizontal' ? newLengthPx : obj.width;
    let newH = obj.orientation === 'horizontal' ? obj.height : newLengthPx;
    
    if (obj.type === 'group' && typeof generarHuecosEstructura === 'function') {
        generarHuecosEstructura(obj, newW, newH);
    } else {
        obj.set({ width: newW, height: newH });
    }
    
    obj.setCoords(); 
    canvas.requestRenderAll();
    if (typeof saveHistory === 'function') saveHistory();
}

// RESTAURADO: Función para los Accesorios (Topes) que causó el error fatal
function applyManualProperties() {
    let obj = canvas.getActiveObject();
    if (!obj) return;
    
    let conjuntoInput = document.getElementById('prop-conjunto');
    if (conjuntoInput && conjuntoInput.value) {
        let newConjunto = conjuntoInput.value.toUpperCase().trim();
        obj.conjunto = newConjunto;
        
        if (obj.textLabelRef) {
            obj.textLabelRef.set({ text: newConjunto });
            if (obj.type === 'group') {
                obj.removeWithUpdate(obj.textLabelRef);
                obj.addWithUpdate(obj.textLabelRef);
            }
        }
    }
    
    canvas.requestRenderAll();
    if (typeof saveHistory === 'function') saveHistory();
}

function applyName(prefix) {
    let obj = canvas.getActiveObject();
    if (!obj || !obj.isComponent) return;
    
    let inputEl = document.getElementById(`prop-${prefix}-name`);
    if (!inputEl) return;
    
    let newName = inputEl.value.toUpperCase().trim();
    
    if (!newName) {
        if (obj.customType === 'termostato') newName = 'TM?';
        else if (obj.customType === 'hidrostato') newName = 'HY?';
        else if (obj.customType && obj.customType.startsWith('controlador')) {
            newName = (obj.physicalData && obj.physicalData.type === 'base') ? 'PLC?' : 'MOD?';
        }
        else if (prefix === 'rele') newName = 'KA?';
        else if (prefix === 'breaker') newName = 'Q?';
        else if (prefix === 'switch') newName = 'SW?';
        else if (prefix === 'converter') newName = 'CI?';
        else if (prefix === 'power') newName = 'G?';
        else if (prefix === 'supresor') newName = 'F?';
        else newName = 'X?';
    }
    
    obj.customName = newName;
    
    if (obj.textLabelRef) { 
        obj.textLabelRef.set({ text: newName }); 
        
        if (obj.type === 'group') {
            obj.removeWithUpdate(obj.textLabelRef);
            obj.addWithUpdate(obj.textLabelRef);
        }
    }
    
    canvas.requestRenderAll();
    if (typeof saveHistory === 'function') saveHistory();
}

// ==========================================
// ACCIONES GENERALES
// ==========================================

function deleteSelected() {
    let activeObjects = canvas.getActiveObjects();
    if (activeObjects.length === 0) return;

    let affectedRails = new Set();
    
    activeObjects.forEach(obj => {
        // ESCUDO FINAL: Ignorar si es el Eje del sistema o la caja de colisión
        if (obj.isSystemAxis || obj === canvas.collisionRect) return

        if (obj.customType === 'riel') {
            let attached = canvas.getObjects().filter(o => o.isComponent && o.riel === obj);
            attached.forEach(comp => { comp.riel = null; });
            if (obj.labelRef) canvas.remove(obj.labelRef);
        } else if (obj.riel) {
            affectedRails.add(obj.riel);
        }
        canvas.remove(obj);
    });

    canvas.discardActiveObject();
    
    affectedRails.forEach(r => {
        if (typeof packRail === 'function') packRail(r);
    }); 
    
    if (typeof actualizarEtiquetasRieles === 'function') actualizarEtiquetasRieles();
    
    canvas.requestRenderAll(); 
    updateProps();
    if (typeof saveHistory === 'function') saveHistory();
}

function exportarAImagen() {
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    let dataURL = canvas.toDataURL({ format: 'png', quality: 1, multiplier: 2 });
    let link = document.createElement('a');
    link.download = 'tablero_layout.png';
    link.href = dataURL;
    link.click();
}

function toggleCanvasTheme() {
    // 1. Activar el Modo Oscuro de Tailwind en el elemento raíz (<html>)
    document.documentElement.classList.toggle('dark');
    let isDark = document.documentElement.classList.contains('dark');
    
    // Función auxiliar para convertir colores Hex a RGB para la animación lineal
    function hexToRgb(hex) {
        let num = parseInt(hex.replace("#", ""), 16);
        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    // Definir los colores iniciales y finales del lienzo según el modo escogido
    let colorOrigen = hexToRgb(isDark ? '#f8fafc' : '#1e293b'); // Modo Claro a Oscuro (o viceversa)
    let colorDestino = hexToRgb(isDark ? '#1e293b' : '#f8fafc');
    
    // Definir la opacidad inicial y final de la cuadrícula de fondo
    let opacidadOrigen = isDark ? 0.5 : 0.05;
    let opacidadDestino = isDark ? 0.05 : 0.5;

    // 2. ANIMACIÓN PARAMÉTRICA DEL LIENZO (Sincronizada con el CSS)
    fabric.util.animate({
        startValue: 0,
        endValue: 1,
        duration: 300, // 300ms de transición suave y profesional
        onChange: function(value) {
            // Calcular el color intermedio cuadro por cuadro (Efecto Fade)
            let r = Math.round(colorOrigen.r + (colorDestino.r - colorOrigen.r) * value);
            let g = Math.round(colorOrigen.g + (colorDestino.g - colorOrigen.g) * value);
            let b = Math.round(colorOrigen.b + (colorDestino.b - colorOrigen.b) * value);
            
            canvas.backgroundColor = `rgb(${r},${g},${b})`;
            
            // Atenuar la opacidad de la imagen de la grilla simultáneamente
            if (canvas.backgroundImage) {
                canvas.backgroundImage.opacity = opacidadOrigen + (opacidadDestino - opacidadOrigen) * value;
            }
            
            // Forzar el redibujado de Fabric en cada paso de la animación
            canvas.requestRenderAll();
        },
        onComplete: function() {
            canvas.requestRenderAll();
        }
    });
}

function toggleShortcuts() {
    const modal = document.getElementById('shortcuts-modal');
    if (modal) {
        modal.classList.toggle('hidden');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
}

// ==========================================
// CONTROL DE PROFUNDIDAD (Z-INDEX)
// ==========================================

function sendToBack() {
    let activeObj = canvas.getActiveObject();
    if (!activeObj) return;
    
    if (activeObj.type === 'activeSelection') {
        activeObj.getObjects().forEach(obj => canvas.sendToBack(obj));
    } else {
        canvas.sendToBack(activeObj);
    }
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    if (typeof saveHistory === 'function') saveHistory();
}

function bringToFront() {
    let activeObj = canvas.getActiveObject();
    if (!activeObj) return;
    
    if (activeObj.type === 'activeSelection') {
        activeObj.getObjects().forEach(obj => canvas.bringToFront(obj));
    } else {
        canvas.bringToFront(activeObj);
    }
    canvas.discardActiveObject();
    canvas.requestRenderAll();
    if (typeof saveHistory === 'function') saveHistory();
}

// ==========================================
// CONTROL DEL MENÚ LATERAL (HAMBURGUESA)
// ==========================================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar-left');
    if (sidebar) {
        // -ml-32 empuja la barra 8rem hacia la izquierda, ocultándola de la vista
        sidebar.classList.toggle('-ml-32');
    }
}
// ==========================================
// CONTROL DEL PANEL LATERAL DERECHO
// ==========================================
function togglePropertiesPanel() {
    const wrapper = document.getElementById('properties-wrapper');
    if (wrapper) {
        wrapper.classList.toggle('-mr-64');
    }
}

// ==========================================
// CONTROL DEL PANEL INFERIOR (P2P)
// ==========================================
function toggleWiringPanel() {
    const panel = document.getElementById('wiring-panel');
    if (panel) {
        // translate-y-full empuja el panel hacia abajo ocultándolo, 
        // al quitarlo el panel sube a su posición natural
        panel.classList.toggle('translate-y-full');
    }
}

// ==========================================
// CONTROL DE TAPAS DE CANALETAS
// ==========================================
window.mostrarTapasCanaletas = true; // Estado inicial

function toggleTapasCanaletas() {
    window.mostrarTapasCanaletas = !window.mostrarTapasCanaletas;
    
    // Cambiar el texto e ícono del botón
    let btnText = document.getElementById('text-tapas');
    if (btnText) btnText.innerText = window.mostrarTapasCanaletas ? "Ocultar Tapas" : "Mostrar Tapas";
    
    // Buscar todas las canaletas en el lienzo y apagar/prender sus tapas internas
    let canaletas = canvas.getObjects().filter(o => o.customType === 'canaleta');
    canaletas.forEach(c => {
        if (c.type === 'group') {
            c.getObjects().forEach(subObj => {
                // Solo modificamos las piezas que marcamos como "isTapaCanaleta"
                if (subObj.isTapaCanaleta) {
                    subObj.set('visible', window.mostrarTapasCanaletas);
                }
            });
            c.set('dirty', true); // Forzar a Fabric a refrescar el grupo
        }
    });
    
    // CRÍTICO: Reordenar las capas (Z-Index) cada vez que tocamos el botón
    if (typeof WireManager !== 'undefined') {
        WireManager.renderWiresOnCanvas();
    } else {
        canvas.requestRenderAll();
    }
}