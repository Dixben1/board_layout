function addRelay(type) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = [];
    let is4C = type.includes('4c'); let isSplit = type.includes('split'); let isInverted = type.includes('_inv');
    let yDir = isInverted ? -1 : 1; let xDir = isInverted ? -1 : 1;

    let physicalData = { w: is4C ? 27.0 : 16.0, d: 80 }; let defaultName = "KA?";

    let base = new fabric.Rect({ left: cx, top: cy, width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: '#1e293b', stroke: '#0f172a', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' });
    groupElements.push(base);

    let zocaloY = isSplit ? cy + (22 * PX_PER_MM * yDir) : cy + (32 * PX_PER_MM * yDir);
    let zocaloH = isSplit ? 32 * PX_PER_MM : 16 * PX_PER_MM;
    groupElements.push(new fabric.Rect({ left: cx, top: zocaloY, width: base.width - 4, height: zocaloH, fill: '#334155', rx: 1, ry: 1, originX: 'center', originY: 'center'}));

    let screwXOffsets = is4C ? [-45, -15, 15, 45] : [-15, 15];
    let prefixes = is4C ? ['4', '3', '2', '1'] : ['2', '1'];

    function drawScrewRow(yPos, suffix) {
        let actualY = cy + (yPos * PX_PER_MM * yDir);
        screwXOffsets.forEach((xOff, index) => {
            let actualX = cx + (xOff * xDir); 
            groupElements.push(new fabric.Circle({ left: actualX, top: actualY, radius: 4, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
            groupElements.push(new fabric.Line([actualX - 2, actualY, actualX + 2, actualY], { stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center'}));
            groupElements.push(new fabric.Line([actualX, actualY - 2, actualX, actualY + 2], { stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center'}));
            groupElements.push(new fabric.Text(prefixes[index] + suffix, { left: actualX, top: actualY - 11, fontSize: 10, fill: '#94a3b8', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
        });
    }

    if (isSplit) { drawScrewRow(-35, '2'); drawScrewRow(-20, '4'); drawScrewRow(32, '1'); } 
    else { drawScrewRow(-35, '1'); drawScrewRow(-22, '4'); drawScrewRow(-9, '2'); }

    let coilYPos = isSplit ? 12 : 32; let actualCoilY = cy + (coilYPos * PX_PER_MM * yDir); let coilXOffset = (base.width / 2) - 12;
    
    groupElements.push(new fabric.Circle({ left: cx - (coilXOffset * xDir), top: actualCoilY, radius: 4.5, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Text("A2", { left: cx - (coilXOffset * xDir), top: actualCoilY - 11, fontSize: 10, fill: '#94a3b8', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
    
    groupElements.push(new fabric.Circle({ left: cx + (coilXOffset * xDir), top: actualCoilY, radius: 4.5, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Text("A1", { left: cx + (coilXOffset * xDir), top: actualCoilY - 11, fontSize: 10, fill: '#94a3b8', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));

    let textLabel = new fabric.Text(defaultName, { fontSize: 16, fill: '#f8fafc', left: cx, top: cy + ((isSplit ? -5 : 12) * PX_PER_MM * yDir), originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold'});
    groupElements.push(textLabel);

    let releGroup = new fabric.Group(groupElements, { left: cx - (base.width/2), top: cy - (base.height/2), customType: type, customName: defaultName, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });
    canvas.add(releGroup); fijarEnRielActivo(releGroup);
}