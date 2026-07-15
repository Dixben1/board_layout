// ==========================================
// DIBUJO PARAMÉTRICO DE RIELES Y CANALETAS
// ==========================================

function iniciarDibujoEstructura(pointer) {
    AppState.isDrawing = true; 
    AppState.drawStartX = pointer.x; 
    AppState.drawStartY = pointer.y;
    
    AppState.tempDrawingObj = new fabric.Rect({
        left: AppState.drawStartX, top: AppState.drawStartY, width: 1, height: 1, 
        fill: AppState.currentMode === 'draw-duct' ? 'rgba(148, 163, 184, 0.3)' : 'rgba(100, 116, 139, 0.5)', 
        stroke: '#475569', strokeWidth: 1, strokeDashArray: [5, 5],
        selectable: false, customType: AppState.currentMode === 'draw-duct' ? 'canaleta' : 'riel',
        orientation: 'horizontal'
    });
    canvas.add(AppState.tempDrawingObj);
}

function actualizarDibujoEstructura(pointer) {
    let dx = pointer.x - AppState.drawStartX; 
    let dy = pointer.y - AppState.drawStartY;
    let fixedW = AppState.currentToolParams.w * PX_PER_MM;
    
    if (Math.abs(dx) > Math.abs(dy)) {
        AppState.tempDrawingObj.set({ left: dx > 0 ? AppState.drawStartX : pointer.x, top: AppState.drawStartY - fixedW/2, width: Math.abs(dx), height: fixedW, orientation: 'horizontal' });
    } else {
        AppState.tempDrawingObj.set({ left: AppState.drawStartX - fixedW/2, top: dy > 0 ? AppState.drawStartY : pointer.y, width: fixedW, height: Math.abs(dy), orientation: 'vertical' });
    }
    canvas.renderAll();
}

function finalizarDibujoEstructura() {
    if(AppState.tempDrawingObj.width < 10 && AppState.tempDrawingObj.height < 10) {
        canvas.remove(AppState.tempDrawingObj); 
    } else { 
        let isHoriz = AppState.tempDrawingObj.orientation === 'horizontal';
        let finalW = AppState.tempDrawingObj.width;
        let finalH = AppState.tempDrawingObj.height;
        let finalLeft = AppState.tempDrawingObj.left;
        let finalTop = AppState.tempDrawingObj.top;
        
        // 1. Grupo en la posición exacta del mouse (originX: left, originY: top)
        let finalGroup = new fabric.Group([], {
            left: finalLeft,
            top: finalTop,
            customType: AppState.tempDrawingObj.customType,
            orientation: AppState.tempDrawingObj.orientation,
            selectable: true,
            hasControls: true, 
            originX: 'left',
            originY: 'top'
        });
        
        // 2. BLOQUEO: Solo se puede estirar a lo largo (anchura en horizontal)
        finalGroup.setControlsVisibility({
            mt: !isHoriz, mb: !isHoriz, 
            ml: isHoriz, mr: isHoriz, 
            tl: false, tr: false, bl: false, br: false, mtr: false
        });
        finalGroup.lockScalingY = isHoriz;
        finalGroup.lockScalingX = !isHoriz;
        
        // 3. Generar Huecos
        generarHuecosEstructura(finalGroup, finalW, finalH);
        
        canvas.remove(AppState.tempDrawingObj);
        canvas.add(finalGroup);
        
        if (finalGroup.customType === 'riel') actualizarEtiquetasRieles();
    }
    AppState.isDrawing = false; 
    AppState.tempDrawingObj = null;
    setMode('select', document.getElementById('btn-select'));
    if (typeof saveHistory === 'function') saveHistory();
}

// LA MAGIA DE LAS COORDENADAS: Reconstruye huecos sin mover la pieza
function generarHuecosEstructura(group, newW, newH) {
    let isRail = group.customType === 'riel';
    let isHoriz = group.orientation === 'horizontal';
    
    // Medidas exactas
    let startOffset = (isRail ? 3.5 : 21.5) * PX_PER_MM;
    let ovalW = (isRail ? 15 : 7) * PX_PER_MM;
    let ovalH = (isRail ? 6 : 4) * PX_PER_MM;
    let gap = (isRail ? 10 : 42.5) * PX_PER_MM;
    let step = ovalW + gap;
    
    let length = isHoriz ? newW : newH;
    let thick = isHoriz ? newH : newW;
    
    // GUARDIA DE POSICIÓN: Memorizamos dónde está
    let savedLeft = group.left;
    let savedTop = group.top;
    
    // Limpieza
    let oldObjs = group.getObjects();
    oldObjs.forEach(o => group.remove(o));
    
    let elementos = [];
    
    // 1. BASE: El Riel es gris oscuro, la Canaleta ahora tiene fondo PVC claro SÓLIDO
    elementos.push(new fabric.Rect({
        left: 0, top: 0, width: isHoriz ? length : thick, height: isHoriz ? thick : length,
        fill: isRail ? '#94a3b8' : '#e2e8f0', 
        stroke: isRail ? '#475569' : '#94a3b8', 
        strokeWidth: isRail ? 2 : 1,
        originX: 'center', originY: 'center'
    }));
    
    if (isRail) {
        elementos.push(new fabric.Line(isHoriz ? [-length/2, -thick/4, length/2, -thick/4] : [-thick/4, -length/2, -thick/4, length/2], { stroke: '#cbd5e1', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
        elementos.push(new fabric.Line(isHoriz ? [-length/2, thick/4, length/2, thick/4] : [thick/4, -length/2, thick/4, length/2], { stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
    }

    // 2. DIBUJO DE LOS HUECOS
    let currentPos = startOffset;
    let startLeft = isHoriz ? -(length/2) : 0;
    let startTop = isHoriz ? 0 : -(length/2);

    while (currentPos + ovalW <= length) {
        let cx = isHoriz ? (startLeft + currentPos + ovalW/2) : 0;
        let cy = isHoriz ? 0 : (startTop + currentPos + ovalW/2);
        
        elementos.push(new fabric.Rect({
            left: cx, top: cy,
            width: isHoriz ? ovalW : ovalH, height: isHoriz ? ovalH : ovalW,
            fill: '#1e293b', 
            rx: Math.min(ovalW, ovalH)/2, ry: Math.min(ovalW, ovalH)/2, 
            originX: 'center', originY: 'center'
        }));
        currentPos += step;
    }
    
    // ==========================================
    // 3. NUEVO: LA TAPA DE LA CANALETA
    // ==========================================
    if (!isRail) {
        // Leemos el estado global del botón (por defecto, encendido)
        let showTapas = typeof window.mostrarTapasCanaletas === 'undefined' ? true : window.mostrarTapasCanaletas;
        
        let tapa = new fabric.Rect({
            left: 0, top: 0, width: isHoriz ? length : thick, height: isHoriz ? thick : length,
            fill: '#cbd5e1', // Gris plástico sólido (Tapa visual)
            stroke: '#94a3b8', strokeWidth: 1,
            originX: 'center', originY: 'center',
            isTapaCanaleta: true,
            visible: showTapas
        });
        
        // Líneas decorativas para dar efecto 3D de extrusión de PVC
        let dec1 = new fabric.Line(
            isHoriz ? [-length/2, -thick/4, length/2, -thick/4] : [-thick/4, -length/2, -thick/4, length/2], 
            { stroke: '#f8fafc', strokeWidth: 1, originX: 'center', originY: 'center', isTapaCanaleta: true, visible: showTapas }
        );
        let dec2 = new fabric.Line(
            isHoriz ? [-length/2, thick/4, length/2, thick/4] : [thick/4, -length/2, thick/4, length/2], 
            { stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center', isTapaCanaleta: true, visible: showTapas }
        );

        // Agregamos la tapa a los elementos
        elementos.push(tapa, dec1, dec2);
    }
    
    // Inyectamos todo sin alterar el recalculador automático
    elementos.forEach(el => group.add(el));
    
    // RESTAURAMOS TAMAÑO, POSICIÓN Y RESETEAMOS LA ESCALA
    group.set({
        width: length, 
        height: thick,
        left: savedLeft, 
        top: savedTop,
        scaleX: 1, 
        scaleY: 1
    });
    group.setCoords();
}