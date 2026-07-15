function createConnectionPoint(cx, cy, baseWidth, baseHeight, yPct, logicalRef) {
    let x = cx + baseWidth / 2;
    let y = cy - baseHeight / 2 + (baseHeight * yPct); 
    let radius = 2.0 * PX_PER_MM; 
    
    let visualCircle = new fabric.Circle({ left: x - 15.0, top: y, radius: radius, fill: '#f8fafc', stroke: '#64748b', strokeWidth: 1.5, originX: 'center', originY: 'center' });
    let logicalNode = new fabric.Circle({ left: x - 15.0, top: y, radius: radius, fill: 'transparent', stroke: 'transparent', strokeWidth: 0, originX: 'center', originY: 'center', logicalName: logicalRef, isConnectionNode: true });
    let label = new fabric.Text("", { left: x - 15.0, top: y, fontSize: 10.5, fill: '#0f172a', originX: 'center', originY: 'center', textAlign: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold', isNodeLabel: true, logicalRef: logicalRef });
    return [visualCircle, logicalNode, label];
}

function addTerminal(type) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; 
    let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = [];
    let physicalData = { w: 6.0, d: 81 }; 
    let conjunto = type === 'tope_inicio' ? "X?" : ""; 
    let numero = type.includes('gnd') ? "GND" : (type === 'tapa' || type.startsWith('tope') ? "" : "?");
    let bgColor = type.includes('gnd') ? COLOR_GREEN_GND : COLOR_BEIGE;

    let base = new fabric.Rect({ left: cx, top: cy, fill: bgColor, stroke: '#52525b', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' });

    if (type.includes('2pisos')) {
        physicalData = { w: 6.0, d: 81 }; 
        base.set({ width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM });
        groupElements.push(base);
        groupElements.push(new fabric.Rect({ 
            left: cx, top: cy, width: base.width-4, height: base.height * 0.45, 
            fill: type.includes('gnd') ? '#10b981' : '#f8fafc', 
            stroke: 'rgba(0,0,0,0.3)', strokeWidth: 1, rx: 1, ry: 1, 
            originX: 'center', originY: 'center' }));
        
        if (type === '2pisos_msup') {
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.12, '.2_OUT')); 
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.35, '.1_OUT')); 
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.65, '.1_IN'));   
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.88, '.2_IN'));   
        } else {
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.12, '.2_IN'));   
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.35, '.1_IN'));   
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.65, '.1_OUT'));  
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.88, '.2_OUT'));  
        }
    } 
    else if (type === '3vias' || type === '3vias_inv') {
        physicalData = { w: 6.0, d: 65 }; 
        base.set({ width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM });
        groupElements.push(base);
        groupElements.push(new fabric.Rect({ left: cx, top: cy, width: base.width-4, height: base.height*0.8, fill: '#f8fafc', stroke: 'rgba(0,0,0,0.2)', strokeWidth: 1, originX: 'center', originY: 'center'}));

        if (type === '3vias') {
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.20, '.1')); 
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.40, '.2')); 
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.80, '.3')); 
        } else {
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.20, '.1')); 
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.60, '.2')); 
            groupElements.push(...createConnectionPoint(cx, cy, base.width, base.height, 0.80, '.3')); 
        }
    }
    else if (type === 'tapa' || type.startsWith('tope')) {
        physicalData = { w: type==='tapa'? 4.0 : 8.0, d: type==='tapa'? 100 : 51 }; 
        base.set({ width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: type==='tapa'?COLOR_BEIGE:COLOR_BEIGE_DARK });
        groupElements.push(base);
        if(type.startsWith('tope')) {
            groupElements.push(new fabric.Circle({ left: cx, top: cy - base.height/2 + 20, radius: 4, fill: '#94a3b8', originX: 'center', originY: 'center'}));
            groupElements.push(new fabric.Circle({ left: cx, top: cy + base.height/2 - 15, radius: 4, fill: '#94a3b8', originX: 'center', originY: 'center'}));
        } 
    }

    let textLabel = null;
    if (type === 'tope_inicio') {
        textLabel = new fabric.Text(conjunto, { fontSize: 13, left: cx, top: (cy - base.height / 2 + (5 * PX_PER_MM)), originX: 'center', originY: 'top', textAlign: 'center', fill: '#0f172a', fontFamily: FONT_FAMILY, fontWeight: 'bold'});
        groupElements.push(textLabel);
    }

    let termGroup = new fabric.Group(groupElements, { left: cx - (base.width/2), top: cy - (base.height/2), customType: `bornera_${type}`, conjunto: conjunto, numero: numero, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });

    canvas.add(termGroup); fijarEnRielActivo(termGroup);
}