// ==========================================
// DIBUJO DE EQUIPOS DE CLIMATIZACIÓN
// ==========================================

function addClimateControl(type) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; 
    let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let isThermo = type === 'termostato';
    let mainColor = isThermo ? '#ef4444' : '#0ea5e9'; // Rojo o Celeste
    let defaultName = isThermo ? "TM?" : "HY?";
    let unitText = isThermo ? "°C" : "%";

    let physicalData = { w: 33.0, d: 60.0 }; // Dimensiones estándar del NSYCCO
    let groupElements = [];

    // Base del equipo
    let base = new fabric.Rect({ left: cx, top: cy, width: physicalData.w * PX_PER_MM, height: physicalData.d * PX_PER_MM, fill: '#f1f5f9', stroke: '#94a3b8', strokeWidth: 1.5, rx: 3, ry: 3, originX: 'center', originY: 'center' });
    groupElements.push(base);

    // Ranuras de ventilación laterales
    for(let i = 0; i < 5; i++) {
        groupElements.push(new fabric.Rect({ left: cx - (13 * PX_PER_MM), top: cy - 15 + (i * 7.5), width: 4 * PX_PER_MM, height: 1.5 * PX_PER_MM, fill: '#cbd5e1', originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Rect({ left: cx + (13 * PX_PER_MM), top: cy - 15 + (i * 7.5), width: 4 * PX_PER_MM, height: 1.5 * PX_PER_MM, fill: '#cbd5e1', originX: 'center', originY: 'center' }));
    }

    // Dial Central
    let dialY = cy - 8 * PX_PER_MM;
    groupElements.push(new fabric.Circle({ left: cx, top: dialY, radius: 11 * PX_PER_MM, fill: '#e2e8f0', stroke: '#cbd5e1', strokeWidth: 1, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Circle({ left: cx, top: dialY, radius: 7 * PX_PER_MM, fill: mainColor, stroke: '#1e293b', strokeWidth: 1, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Rect({ left: cx, top: dialY - 3 * PX_PER_MM, width: 1.5 * PX_PER_MM, height: 5 * PX_PER_MM, fill: '#ffffff', originX: 'center', originY: 'center' })); // Flecha/Indicador

    // Textos del dial
    groupElements.push(new fabric.Text(unitText, { left: cx, top: dialY + 14 * PX_PER_MM, fontSize: 10, fill: '#0f172a', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));

    // Logo Schneider simulado (Fondo negro)
    groupElements.push(new fabric.Rect({ left: cx, top: cy + 10 * PX_PER_MM, width: 22 * PX_PER_MM, height: 6 * PX_PER_MM, fill: '#0f172a', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Text("Schneider", { left: cx, top: cy + 10 * PX_PER_MM, fontSize: 8, fill: '#ffffff', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'normal' }));

    // Bornes de conexión inferiores (1 y 2)
    groupElements.push(new fabric.Circle({ left: cx - 6 * PX_PER_MM, top: cy + 24 * PX_PER_MM, radius: 3, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Text("1", { left: cx - 6 * PX_PER_MM, top: cy + 19 * PX_PER_MM, fontSize: 9, fill: '#0f172a', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
    
    groupElements.push(new fabric.Circle({ left: cx + 6 * PX_PER_MM, top: cy + 24 * PX_PER_MM, radius: 3, fill: '#cbd5e1', stroke: '#64748b', strokeWidth: 1, originX: 'center', originY: 'center' }));
    groupElements.push(new fabric.Text("2", { left: cx + 6 * PX_PER_MM, top: cy + 19 * PX_PER_MM, fontSize: 9, fill: '#0f172a', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));

    // Etiqueta del Nombre (Ej. TM1)
    let textLabel = new fabric.Text(defaultName, { fontSize: 14, fill: '#0f172a', left: cx, top: cy - 25 * PX_PER_MM, originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold'});
    groupElements.push(textLabel);

    let climateGroup = new fabric.Group(groupElements, { left: cx - (physicalData.w*PX_PER_MM/2), top: cy - (physicalData.d*PX_PER_MM/2), customType: type, customName: defaultName, isComponent: true, textLabelRef: textLabel, physicalData: physicalData, hasControls: false });
    
    canvas.add(climateGroup); fijarEnRielActivo(climateGroup);
}