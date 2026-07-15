function addSupresor(type) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = []; let isInverted = type === 'supresor_inv'; let yDir = isInverted ? -1 : 1; let xDir = isInverted ? -1 : 1;
    let physicalData = { w: 54.0, d: 84.0 }; let defaultName = "F?";

    let base = new fabric.Rect({ left: cx, top: cy, width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: '#1e293b', stroke: '#0f172a', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' });
    groupElements.push(base);

    let cartOffsets = [-17.5, 0, 17.5];
    cartOffsets.forEach(off => {
        groupElements.push(new fabric.Rect({ left: cx + (off * PX_PER_MM), top: cy + (5 * PX_PER_MM * yDir), width: 16 * PX_PER_MM, height: 45 * PX_PER_MM, fill: '#f59e0b', stroke: '#d97706', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center'}));
        groupElements.push(new fabric.Rect({ left: cx + (off * PX_PER_MM), top: cy - (10 * PX_PER_MM * yDir), width: 8 * PX_PER_MM, height: 5 * PX_PER_MM, fill: '#22c55e', stroke: '#15803d', strokeWidth: 1, originX: 'center', originY: 'center'}));
    });

    function drawScrew(xOff, yPos, labelText) {
        let actualY = cy + (yPos * PX_PER_MM * yDir); let actualX = cx + (xOff * PX_PER_MM * xDir); 
        groupElements.push(new fabric.Circle({ left: actualX, top: actualY, radius: 4.5, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Text(labelText, { left: actualX, top: actualY + (isInverted ? 11 : -11), fontSize: 9.5, fill: '#94a3b8', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
    }

    drawScrew(-17.5, -34, "L1"); drawScrew(0, -34, "L2"); drawScrew(17.5, -34, "L3");
    drawScrew(0, 34, "PE"); drawScrew(17.5, 34, "PE");

    let actualAuxY = cy + (47 * PX_PER_MM * yDir); let auxX = cx - (14 * PX_PER_MM * xDir); 
    groupElements.push(new fabric.Rect({ left: auxX, top: actualAuxY, width: 20 * PX_PER_MM, height: 10 * PX_PER_MM, fill: '#334155', stroke: '#0f172a', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center'}));
    [-6, 0, 6].forEach((off, i) => {
        let pX = auxX + (off * PX_PER_MM * xDir);
        groupElements.push(new fabric.Circle({ left: pX, top: actualAuxY, radius: 1.5, fill: '#cbd5e1', originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Text(["11", "12", "14"][i], { left: pX, top: actualAuxY + (isInverted ? -8 : 8), fontSize: 8.5, fill: '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'normal' }));
    });

    let textLabel = new fabric.Text(defaultName, { fontSize: 16, fill: '#1e293b', left: cx, top: cy + (15 * PX_PER_MM * yDir), originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold'});
    groupElements.push(textLabel);

    let supresorGroup = new fabric.Group(groupElements, { left: cx - (base.width/2), top: cy - (base.height/2), customType: type, customName: defaultName, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });
    canvas.add(supresorGroup); fijarEnRielActivo(supresorGroup);
}

function addBreaker(type) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = []; let is3P = type === 'breaker_3p'; let poles = is3P ? 3 : 2; let poleWidth = 18.0; 
    let physicalData = { w: poleWidth * poles, d: 84.0 }; let defaultName = "Q?";

    let base = new fabric.Rect({ left: cx, top: cy, width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: '#e2e8f0', stroke: '#94a3b8', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' });
    groupElements.push(base);
    groupElements.push(new fabric.Rect({ left: cx, top: cy, width: base.width, height: 45 * PX_PER_MM, fill: '#f8fafc', stroke: '#cbd5e1', strokeWidth: 1, originX: 'center', originY: 'center'}));
    groupElements.push(new fabric.Rect({ left: cx, top: cy - 2, width: (base.width * 0.6), height: 12 * PX_PER_MM, fill: '#0f172a', rx: 2, ry: 2, originX: 'center', originY: 'center'}));

    for(let i=1; i<poles; i++) {
        let lineX = cx - (base.width/2) + (i * poleWidth * PX_PER_MM);
        groupElements.push(new fabric.Line([lineX, cy - (base.height/2), lineX, cy + (base.height/2)], { stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center'}));
    }

    let startX = cx - (base.width / 2) + (poleWidth / 2 * PX_PER_MM);
    for(let i=0; i<poles; i++) {
        let pX = startX + (i * poleWidth * PX_PER_MM);
        groupElements.push(new fabric.Circle({ left: pX, top: cy - 34 * PX_PER_MM, radius: 4, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Text(`${(i*2)+1}`, { left: pX, top: cy - 23 * PX_PER_MM, fontSize: 10, fill: '#475569', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
        groupElements.push(new fabric.Circle({ left: pX, top: cy + 34 * PX_PER_MM, radius: 4, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Text(`${(i*2)+2}`, { left: pX, top: cy + 23 * PX_PER_MM, fontSize: 10, fill: '#475569', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
    }

    let textLabel = new fabric.Text(defaultName, { fontSize: 16, fill: '#0f172a', left: cx, top: cy + 14 * PX_PER_MM, originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold'});
    groupElements.push(textLabel);

    let breakerGroup = new fabric.Group(groupElements, { left: cx - (base.width/2), top: cy - (base.height/2), customType: type, customName: defaultName, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });
    canvas.add(breakerGroup); fijarEnRielActivo(breakerGroup);
}