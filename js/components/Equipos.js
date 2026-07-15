function addSwitch(type) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = []; let physicalData = { w: 30.0, d: 118.0 }; let defaultName = "SW1";

    let base = new fabric.Rect({ left: cx, top: cy, width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: '#262626', stroke: '#171717', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' });
    groupElements.push(base);
    groupElements.push(new fabric.Rect({ left: cx + (base.width / 2) - 18, top: cy, width: 4, height: base.height - 20, fill: '#f59e0b', originX: 'center', originY: 'center', rx: 2, ry: 2 }));

    let pwrTop = cy - (base.height / 2) + 5 * PX_PER_MM; 
    groupElements.push(new fabric.Rect({ left: cx, top: pwrTop, width: 22 * PX_PER_MM, height: 10 * PX_PER_MM, fill: '#404040', stroke: '#171717', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));

    let pwrLabels = ['24V', '0V', 'GND'];
    [-18, 0, 18].forEach((off, i) => {
        groupElements.push(new fabric.Circle({ left: cx + off, top: pwrTop - 6, radius: 3.5, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1, originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Text(pwrLabels[i], { left: cx + off, top: pwrTop + 9, fontSize: 8.5, fill: '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' })); 
    });

    let portStartY = cy - (base.height / 2) + 80; 
    for (let i = 0; i < 5; i++) {
        let pY = portStartY + (i * 16 * PX_PER_MM); let pX = cx + 18; 
        groupElements.push(new fabric.Rect({ left: pX, top: pY, width: 14 * PX_PER_MM, height: 12 * PX_PER_MM, fill: '#e2e8f0', stroke: '#94a3b8', strokeWidth: 1, rx: 2, ry: 2, originX: 'center', originY: 'center'}));
        groupElements.push(new fabric.Rect({ left: pX, top: pY, width: 10 * PX_PER_MM, height: 8 * PX_PER_MM, fill: '#0f172a', originX: 'center', originY: 'center'}));
        groupElements.push(new fabric.Rect({ left: pX - (5 * PX_PER_MM), top: pY - (4 * PX_PER_MM), width: 2.5 * PX_PER_MM, height: 2 * PX_PER_MM, fill: '#22c55e', originX: 'center', originY: 'center'}));
        groupElements.push(new fabric.Text((i + 1).toString(), { left: cx - 28, top: pY, fontSize: 11, fill: '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold'}));
    }

    let textLabel = new fabric.Text(defaultName, { fontSize: 16, fill: '#f8fafc', left: cx, top: cy + (base.height / 2) - 30, originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' });
    groupElements.push(textLabel);

    let switchGroup = new fabric.Group(groupElements, { left: cx - (base.width/2), top: cy - (base.height/2), customType: type, customName: defaultName, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });
    canvas.add(switchGroup); fijarEnRielActivo(switchGroup);
}

function addConverter(type) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = []; let physicalData = { w: 22.5, d: 100.0 }; let defaultName = "CI?";

    let base = new fabric.Rect({ left: cx, top: cy, width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: '#334155', stroke: '#0f172a', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' });
    groupElements.push(base);

    function drawTerminalBlock(yOffset, bgColor, labels) {
        let bY = cy + (yOffset * PX_PER_MM);
        groupElements.push(new fabric.Rect({ left: cx, top: bY, width: 20 * PX_PER_MM, height: 12 * PX_PER_MM, fill: bgColor, stroke: '#0f172a', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
        [-6, 0, 6].forEach((xOff, i) => {
            let actualX = cx + (xOff * PX_PER_MM);
            groupElements.push(new fabric.Circle({ left: actualX, top: bY - 2 * PX_PER_MM, radius: 2.5, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1, originX: 'center', originY: 'center' }));
            groupElements.push(new fabric.Text(labels[i], { left: actualX, top: bY + 4 * PX_PER_MM, fontSize: 8.5, fill: bgColor === '#ffffff' ? '#0f172a' : '#f8fafc', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
        });
    }

    drawTerminalBlock(-42, '#f97316', ['4', '5', '6']); 
    drawTerminalBlock(-28, '#ffffff', ['1', '2', '3']); 
    drawTerminalBlock(42, '#94a3b8', ['7', '8', '9']);  

    groupElements.push(new fabric.Rect({ left: cx, top: cy + 5 * PX_PER_MM, width: 18 * PX_PER_MM, height: 40 * PX_PER_MM, fill: '#f8fafc', stroke: '#cbd5e1', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
    let textLabel = new fabric.Text(defaultName, { fontSize: 16, fill: '#0f172a', left: cx, top: cy + 5 * PX_PER_MM, originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' });
    groupElements.push(textLabel);

    let converterGroup = new fabric.Group(groupElements, { left: cx - (base.width/2), top: cy - (base.height/2), customType: type, customName: defaultName, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });
    canvas.add(converterGroup); fijarEnRielActivo(converterGroup);
}