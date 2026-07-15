function addPuente(piso) {
    let activeObj = canvas.getActiveObject();
    if (!activeObj || activeObj.type !== 'activeSelection') { alert("Selecciona múltiples borneras arrastrando el ratón."); return; }

    let selectedObjects = activeObj.getObjects();
    canvas.discardActiveObject(); 

    // Permitir 2 pisos y 3 vías
    let items = selectedObjects.filter(o => o.customType && (o.customType.startsWith('bornera_2pisos') || o.customType.startsWith('bornera_3vias')));
    if (items.length < 2) { alert("Selecciona al menos 2 borneras multinivel."); return; }

    let tipoBase = items[0].customType;
    if (!items.every(o => o.customType === tipoBase)) { alert("Todas las borneras seleccionadas deben ser del mismo tipo."); return; }

    items.sort((a, b) => a.left - b.left);
    let riel = items[0].riel;
    if (!items.every(o => o.riel === riel)) { alert("Todas las borneras deben estar en el mismo Riel DIN."); return; }

    let minX = items[0].left; let lastItem = items[items.length - 1]; let maxX = lastItem.left + lastItem.width;
    let totalW = maxX - minX; let cx = minX + totalW / 2;
    
    let yPct = 0;
    let offsetVertical = 0;

    // Cálculo geométrico dinámico dependiendo del tipo y el botón presionado
    if (tipoBase === 'bornera_2pisos_msup') {
        yPct = piso === 'arriba' ? 0.12 : 0.35;
        offsetVertical = piso === 'arriba' ? -5 * PX_PER_MM : 5 * PX_PER_MM;
    } 
    else if (tipoBase === 'bornera_2pisos_minf') {
        yPct = piso === 'arriba' ? 0.65 : 0.88;
        offsetVertical = piso === 'arriba' ? -5 * PX_PER_MM : 5 * PX_PER_MM;
    } 
    else if (tipoBase.startsWith('bornera_3vias')) {
        if (piso === 'arriba') {
            yPct = 0.20;
            offsetVertical = -4 * PX_PER_MM;
        } else if (piso === 'medio') {
            yPct = tipoBase === 'bornera_3vias' ? 0.40 : 0.60;
            offsetVertical = 0;
        } else { // abajo
            yPct = 0.80;
            offsetVertical = 4 * PX_PER_MM;
        }
    }

    let jY = items[0].top + (items[0].height * yPct) + offsetVertical;

    let puenteRect = new fabric.Rect({
        left: cx, top: jY, width: totalW - (4 * PX_PER_MM), height: 4 * PX_PER_MM,
        fill: '#fde047', stroke: '#d97706', strokeWidth: 1.5, rx: 1, ry: 1, originX: 'center', originY: 'center'
    });

    let puenteGroup = new fabric.Group([puenteRect], { customType: 'puente', isComponent: true, riel: riel, hasControls: false });
    canvas.add(puenteGroup); canvas.requestRenderAll(); packRail(riel); 
}

function addPeine(posicion) {
    let activeObj = canvas.getActiveObject();
    if (!activeObj || activeObj.type !== 'activeSelection') { alert("Selecciona múltiples protecciones (Termomagnéticos o Supresores)."); return; }

    let selectedObjects = activeObj.getObjects(); canvas.discardActiveObject();
    let items = selectedObjects.filter(o => o.customType && (o.customType.startsWith('breaker') || o.customType.startsWith('supresor')));
    if (items.length < 2) { alert("Selecciona al menos 2 protecciones."); return; }

    items.sort((a, b) => a.left - b.left);
    let riel = items[0].riel;
    if (!items.every(o => o.riel === riel)) { alert("Todas las protecciones deben estar en el mismo Riel DIN."); return; }

    let hasNorm = items.some(o => o.customType === 'supresor_norm'); let hasInv = items.some(o => o.customType === 'supresor_inv');
    if (hasNorm && posicion === 'abajo') { alert("¡Peligro! No puedes colocar el peine trifásico en las conexiones a Tierra (PE) del supresor Normal."); return; }
    if (hasInv && posicion === 'arriba') { alert("¡Peligro! No puedes colocar el peine trifásico en las conexiones a Tierra (PE) del supresor Invertido."); return; }

    for(let i=0; i < items.length - 1; i++) {
        if (items[i].customType === 'breaker_2p' && items[i+1].customType === 'breaker_2p') { alert("Error de Fases: Un peine trifásico no puede puentear dos llaves de 2 polos contiguas."); return; }
    }

    let minX = items[0].left; let lastItem = items[items.length - 1]; let maxX = lastItem.left + lastItem.width;
    let totalW = maxX - minX; let cx = minX + totalW / 2; let cy = riel.top + riel.height / 2; 

    let bodyOffset = 50 * PX_PER_MM; let pY_body = posicion === 'arriba' ? cy - bodyOffset : cy + bodyOffset;
    let elements = []; let poles = Math.round(totalW / (18 * PX_PER_MM)); let startX = cx - (totalW / 2) + (9 * PX_PER_MM);
    let pinDir = posicion === 'arriba' ? 1 : -1; 

    let teethHeight = 16 * PX_PER_MM; let yTeeth = pY_body + (6 * PX_PER_MM * pinDir);

    for(let i=0; i < poles; i++) {
        elements.push(new fabric.Rect({ left: startX + (i * 18 * PX_PER_MM), top: yTeeth, width: 3.5 * PX_PER_MM, height: teethHeight, fill: '#b45309', rx: 0.5, ry: 0.5, originX: 'center', originY: 'center' }));
    }

    elements.push(new fabric.Rect({ left: cx, top: pY_body, width: totalW, height: 8 * PX_PER_MM, fill: '#f8fafc', stroke: '#94a3b8', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
    elements.push(new fabric.Rect({ left: cx - totalW/2 + 2, top: pY_body, width: 4, height: 8 * PX_PER_MM, fill: '#fde047', originX: 'center', originY: 'center' }));
    elements.push(new fabric.Rect({ left: cx + totalW/2 - 2, top: pY_body, width: 4, height: 8 * PX_PER_MM, fill: '#fde047', originX: 'center', originY: 'center' }));

    let peineGroup = new fabric.Group(elements, { customType: 'peine', isComponent: true, riel: riel, hasControls: false });
    canvas.add(peineGroup); canvas.requestRenderAll(); packRail(riel); 
}