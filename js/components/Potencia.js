function addPowerSupply(voltage) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = []; let physicalData = { w: 34.0, d: 125.0 }; let defaultName = "G?";

    groupElements.push(new fabric.Rect({ left: cx, top: cy, width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: '#cbd5e1', stroke: '#94a3b8', strokeWidth: 1.5, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
    
    let frontW = physicalData.w * PX_PER_MM - 6; let frontH = physicalData.d * PX_PER_MM - 4;
    groupElements.push(new fabric.Rect({ left: cx, top: cy, width: frontW, height: frontH, fill: '#1e293b', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Rect({ left: cx, top: cy, width: frontW - 4, height: frontH * 0.6, fill: '#f97316', rx: 1, ry: 1, originX: 'center', originY: 'center' }));

    let topBlockY = cy - (frontH / 2) + 12 * PX_PER_MM;
    groupElements.push(new fabric.Rect({ left: cx, top: topBlockY, width: frontW - 8, height: 16 * PX_PER_MM, fill: '#0f172a', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
    let topLabels = ['1+', '2+', '1-', '2-'];
    let topOffsets = [-30, -10, 10, 30]; 
    topOffsets.forEach((off, i) => {
        groupElements.push(new fabric.Circle({ left: cx + off, top: topBlockY - 3 * PX_PER_MM, radius: 3, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1, originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Text(topLabels[i], { left: cx + off, top: topBlockY + 4.5 * PX_PER_MM, fontSize: 8.5, fill: '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
    });

    let botBlockY = cy + (frontH / 2) - 12 * PX_PER_MM;
    groupElements.push(new fabric.Rect({ left: cx, top: botBlockY, width: frontW - 8, height: 16 * PX_PER_MM, fill: '#0f172a', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
    let botLabels = ['L', 'N', 'PE'];
    let botOffsets = [-20, 0, 20]; 
    botOffsets.forEach((off, i) => {
        groupElements.push(new fabric.Circle({ left: cx + off, top: botBlockY + 3 * PX_PER_MM, radius: 3, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1, originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Text(botLabels[i], { left: cx + off, top: botBlockY - 4.5 * PX_PER_MM, fontSize: 8.5, fill: '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
    });

    let textVoltage = voltage === '24v' ? '24V 3A' : '48V 2A';
    groupElements.push(new fabric.Text("PROeco", { left: cx, top: cy - 10 * PX_PER_MM, fontSize: 10, fill: '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
    groupElements.push(new fabric.Text(textVoltage, { left: cx, top: cy + 5 * PX_PER_MM, fontSize: 8, fill: '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));

    let textLabel = new fabric.Text(defaultName, { fontSize: 16, fill: '#0f172a', left: cx, top: cy + 20 * PX_PER_MM, originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' });
    groupElements.push(textLabel);

    let psGroup = new fabric.Group(groupElements, { left: cx - (physicalData.w*PX_PER_MM/2), top: cy - (physicalData.d*PX_PER_MM/2), customType: `power_${voltage}`, customName: defaultName, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });
    canvas.add(psGroup); fijarEnRielActivo(psGroup);
}