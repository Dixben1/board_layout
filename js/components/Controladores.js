// ==========================================
// DICCIONARIO DE HARDWARE: CONTROLADORES Y MÓDULOS
// ==========================================
const PLC_CATALOG = {
    // --- FAMILIA ALLEN-BRADLEY MICRO800 ---
    "Micro820_20AWB": {
        brand: "AB", type: "base", w: 104, d: 90, pluginSlots: 2,
        terminalsTop: ['Vref IO', '-DC24', 'I-00', 'I-01', 'I-02', 'I-03', 'COM0', 'I-04', 'I-05', 'I-06', 'I-07', 'I-08', 'I-09', 'I-10', 'I-11', 'NU'],
        terminalsMiddle: ['D+', 'D-', 'G', 'Rx', 'Tx', 'G'], 
        terminalsBottom: ['+DC24', '-DC24', '-DC24', 'VO-0', 'NU', 'CM0', 'O-00', 'CM1', 'O-01', 'CM2', 'O-02', 'O-03', 'CM3', 'O-04', 'O-05', 'O-06']
    },
    "Micro850_24QWB": {
        brand: "AB", type: "base", w: 158, d: 90, pluginSlots: 3,
        terminalsTop: ['COM0', 'I00', 'I01', 'I02', 'I03', 'I04', 'I05', 'I06', 'I07', 'COM1', 'I08', 'I09', 'I10', 'I11', 'I12', 'I13'],
        terminalsBottom: ['+24', '-24', 'CM0', 'O00', 'O01', 'CM1', 'O02', 'O03', 'O04', 'O05', 'O06', 'O07', 'O08', 'O09', 'CM2']
    },
    "2085_IQ16": {
        brand: "AB", type: "expansion", w: 44.5, d: 90, pluginSlots: 0,
        terminalsTop: [], terminalsBottom: [],
        terminalsFront: ['I-00', 'I-01', 'COM0', 'I-02', 'I-03', 'COM0', 'I-04', 'I-05', 'COM0', 'I-06', 'I-07', 'COM0'],
        terminalsBack:  ['I-08', 'I-09', 'COM1', 'I-10', 'I-11', 'COM1', 'I-12', 'I-13', 'COM1', 'I-14', 'I-15', 'COM1']
    },
    "2080_IF2": {
        brand: "AB", type: "plugin", w: 31.5, d: 62, pluginSlots: 0,
        terminalsTop: ['VI-0', 'CI-0', 'COM', 'VI-1', 'CI-1', 'COM'],
        terminalsBottom: ['COM', 'NC', 'NC', 'COM', 'NC', 'NC']
    },
    "2080_IF4": {
        brand: "AB", type: "plugin", w: 31.5, d: 62, pluginSlots: 0,
        terminalsTop: ['VI-0', 'CI-0', 'COM', 'VI-1', 'CI-1', 'COM'],
        terminalsBottom: ['COM', 'VI-2', 'CI-2', 'COM', 'VI-3', 'CI-3']
    },

    // --- FAMILIA SCHNEIDER MODICON ---
    "TM221CE16T": {
        brand: "Schneider", type: "base", w: 95, d: 90, pluginSlots: 0,
        terminalsTop: ['NC', 'NC', 'COM', 'I0', 'I1', 'I2', 'I3', 'I4', 'I5', 'I6', 'I7', 'I8'],
        terminalsBottom: ['24V', '0V', 'PE', 'Q0', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'V+', 'V-']
    },
    "TM251MESC": {
        brand: "Schneider", type: "base", w: 54, d: 90, pluginSlots: 0,
        terminalsTop: [],
        terminalsBottom: ['24V', '0V', 'GND']
    },
    "TM200C16R": {
        brand: "Schneider", type: "base", w: 110, d: 90, pluginSlots: 0,
        terminalsTop: ['24V', '0V', 'COM0', 'I0', 'I1', 'I2', 'I3', 'I4', 'I5', 'I6', 'I7', 'I8'],
        // CORRECCIÓN: 16 bornes exactos divididos lógicamente más adelante (3 + 4 + 9)
        terminalsBottom: ['L', 'N', 'PE', 'D1', 'D0', 'SHD', 'COM', 'CM0', 'Q0', 'Q1', 'Q2', 'Q3', 'CM1', 'Q4', 'Q5', 'Q6']
    },
    "TM200CE24R": {
        brand: "Schneider", type: "base", w: 130, d: 90, pluginSlots: 0,
        terminalsTop: ['24V', '0V', 'COM0', 'I0', 'I1', 'I2', 'I3', 'I4', 'I5', 'I6', 'I7', 'COM1', 'I8', 'I9', 'I10', 'I11', 'I12', 'I13'],
        // CORRECCIÓN: 21 bornes inferiores, separados lógicamente más adelante (3, 4 y 14)
        terminalsBottom: ['L', 'N', 'PE', 'D1', 'D0', 'SHD', 'COM', 'CM0', 'Q0', 'Q1', 'Q2', 'Q3', 'CM1', 'Q4', 'Q5', 'Q6', 'CM2', 'Q7', 'Q8', 'Q9', 'NC']
    },
    "TM200CE40R": {
        brand: "Schneider", type: "base", w: 175, d: 90, pluginSlots: 0,
        // Bloque superior de 18 + Bloque de 10
        terminalsTop: ['24V', '0V', 'COM0', 'I0', 'I1', 'I2', 'I3', 'I4', 'I5', 'I6', 'I7', 'COM1', 'I8', 'I9', 'I10', 'I11', 'I12', 'I13', 'I14', 'I15', 'I16', 'I17', 'I18', 'I19', 'I20', 'I21', 'I22', 'I23'],
        // Bloques inferiores: Alimentación (3) + Serial (4) + Relés 1 (12) + Relés 2 (10)
        terminalsBottom: ['L', 'N', 'PE', 'D1', 'D0', 'SHD', 'COM', 'NC', 'CM0', 'Q0', 'Q1', 'Q2', 'Q3', 'NC', 'CM1', 'Q4', 'Q5', 'Q6', 'Q7', 'CM2', 'Q8', 'Q9', 'Q10', 'Q11', 'CM3', 'Q12', 'Q13', 'Q14', 'Q15']
    },
    "TM3DI16": {
        brand: "Schneider", type: "expansion", w: 30, d: 90, pluginSlots: 0,
        terminalsTop: ['0', '1', '2', '3', '4', '5', '6', '7', 'COM', 'COM'],
        terminalsBottom: ['8', '9', '10', '11', '12', '13', '14', '15', 'COM', 'COM']
    },
    "TM3DQ16R": {
        brand: "Schneider", type: "expansion", w: 30, d: 90, pluginSlots: 0,
        terminalsTop: ['0', '1', '2', '3', '4', '5', '6', '7', 'COM', 'COM'],
        terminalsBottom: ['8', '9', '10', '11', '12', '13', '14', '15', 'COM', 'COM']
    },
    "TM3AI8": {
        brand: "Schneider", type: "expansion", w: 30, d: 90, pluginSlots: 0,
        terminalsTop: ['24V', '0', 'GND', 'NC', 'I0+', 'I0-', 'I1+', 'I1-', 'I2+', 'I2-'],
        terminalsBottom: ['I3+', 'I3-', 'I4+', 'I4-', 'I5+', 'I5-', 'I6+', 'I6-', 'I7+', 'I7-']
    }
};

// ==========================================
// FUNCIÓN MAESTRA DE DIBUJO (PARAMÉTRICA Y REALISTA)
// ==========================================
function addController(modelId) {
    let hardware = PLC_CATALOG[modelId];
    if (!hardware) return;

    // ==========================================
    // 1. LÓGICA DE PLUG-INS (2080_IF)
    // ==========================================
    if (hardware.type === 'plugin') {
        let activeObj = canvas.getActiveObject();
        
        if (!activeObj || !activeObj.customType || !activeObj.customType.startsWith('controlador_Micro8')) {
            alert("Por favor, selecciona primero el PLC Micro800 en el lienzo donde deseas instalar este módulo Plug-in.");
            return;
        }

        let plc = activeObj;
        let plcModelId = plc.customType.replace('controlador_', '');
        let plcHardware = PLC_CATALOG[plcModelId];
        let slots = plcHardware ? (plcHardware.pluginSlots || 0) : 0;

        let slotIndex = -1;
        for (let i = 0; i < slots; i++) {
            let isOccupied = canvas.getObjects().some(o => o.parentPLC === plc && o.slotIndex === i);
            if (!isOccupied) {
                slotIndex = i;
                break;
            }
        }

        if (slotIndex === -1) {
            alert("Este PLC ya no tiene slots frontales disponibles para más Plug-ins.");
            return;
        }

        let bayW = 31.5 * PX_PER_MM;
        let wPx = plc.physicalData.w * PX_PER_MM; 
        
        let plcCenterX = plc.left + (plc.width / 2);
        let physicalLeft = plcCenterX - (wPx / 2);
        let leftPanelW = wPx - (slots * bayW); 

        let slotCenterX = physicalLeft + leftPanelW + (bayW / 2) + (slotIndex * bayW);
        let slotCenterY = plc.top + (plc.height / 2);

        let cx = slotCenterX;
        let cy = slotCenterY;

        let groupElements = [];
        let defaultName = "MOD?";
        let textLabelRef = null;

        let base = new fabric.Rect({ left: cx, top: cy, width: hardware.w * PX_PER_MM, height: hardware.d * PX_PER_MM, fill: '#e2e8f0', stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center' });
        groupElements.push(base);

        groupElements.push(new fabric.Text("AB Allen-Bradley", { left: cx - (base.width/2) + 2*PX_PER_MM, top: cy - (base.height/2) + 6*PX_PER_MM, fontSize: 6, fill: '#64748b', fontFamily: FONT_FAMILY, fontWeight: 'bold', originX: 'left', originY: 'center' }));
        groupElements.push(new fabric.Text(modelId.replace('_', '-'), { left: cx - (base.width/2) + 2*PX_PER_MM, top: cy - (base.height/2) + 16*PX_PER_MM, fontSize: 7, fill: '#64748b', fontFamily: 'monospace', fontWeight: 'bold', originX: 'left', originY: 'center' }));

        textLabelRef = new fabric.Text(defaultName, { fontSize: 12, fill: '#0f172a', left: cx + (base.width/2) - 3*PX_PER_MM, top: cy - (base.height/2) + 6*PX_PER_MM, originX: 'right', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: '900'});
        groupElements.push(textLabelRef);

        let diagW = (hardware.w * PX_PER_MM) - 4*PX_PER_MM;
        let diagH = 12*PX_PER_MM;
        let diagY = cy - 4*PX_PER_MM;
        
        groupElements.push(new fabric.Rect({ left: cx, top: diagY, width: diagW, height: diagH, fill: 'transparent', stroke: '#94a3b8', strokeWidth: 0.5, originX: 'center', originY: 'center' }));
        groupElements.push(new fabric.Line([cx - diagW/2, diagY], [cx + diagW/2, diagY], { stroke: '#94a3b8', strokeWidth: 0.5, originX: 'center', originY: 'center'}));

        let paso = diagW / 6;
        let inicioX = cx - (diagW/2) + (paso/2);
        
        groupElements.push(new fabric.Text("B", { left: cx - (diagW/2) - 1*PX_PER_MM, top: diagY - 3*PX_PER_MM, fontSize: 5, fill: '#64748b', fontFamily: 'monospace', originX: 'right', originY: 'center' }));
        groupElements.push(new fabric.Text("A", { left: cx - (diagW/2) - 1*PX_PER_MM, top: diagY + 3*PX_PER_MM, fontSize: 5, fill: '#64748b', fontFamily: 'monospace', originX: 'right', originY: 'center' }));

        for(let n=1; n<=6; n++){
             groupElements.push(new fabric.Text(n.toString(), { left: inicioX + (paso*(n-1)), top: diagY - 8*PX_PER_MM, fontSize: 6, fill: '#475569', fontFamily: 'monospace', fontWeight: 'bold', originX: 'center', originY: 'center' }));
        }

        hardware.terminalsTop.forEach((txt, i) => {
            groupElements.push(new fabric.Text(txt, { left: inicioX + (paso*i), top: diagY - 3*PX_PER_MM, fontSize: 5.5, fill: '#1e293b', fontFamily: 'monospace', fontWeight: 'bold', originX: 'center', originY: 'center' }));
            if(i < 5) groupElements.push(new fabric.Line([inicioX + (paso*i) + (paso/2), diagY - diagH/2], [inicioX + (paso*i) + (paso/2), diagY + diagH/2], { stroke: '#94a3b8', strokeWidth: 0.5, originX: 'center', originY: 'center'}));
        });
        hardware.terminalsBottom.forEach((txt, i) => {
            groupElements.push(new fabric.Text(txt, { left: inicioX + (paso*i), top: diagY + 3*PX_PER_MM, fontSize: 5.5, fill: '#1e293b', fontFamily: 'monospace', fontWeight: 'bold', originX: 'center', originY: 'center' }));
        });

        let anchoBorne = (hardware.w * PX_PER_MM) - 4*PX_PER_MM;
        let pasoBorne = anchoBorne / 6;
        let inicioBorneX = cx - (anchoBorne/2) + (pasoBorne/2);

        let yB = cy + 20.5*PX_PER_MM;
        groupElements.push(new fabric.Rect({ left: cx, top: yB, width: anchoBorne, height: 7*PX_PER_MM, fill: '#16a34a', stroke: '#14532d', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
        hardware.terminalsTop.forEach((ref, i) => {
            let bx = inicioBorneX + (pasoBorne*i);
            groupElements.push(new fabric.Circle({ left: bx, top: yB, radius: 2*PX_PER_MM, fill: '#e2e8f0', stroke: '#334155', strokeWidth: 0.5, originX: 'center', originY: 'center', isConnectionNode: true, logicalRef: ref + "_B" })); 
            groupElements.push(new fabric.Line([bx - 1.5*PX_PER_MM, yB, bx + 1.5*PX_PER_MM, yB], { stroke: '#475569', strokeWidth: 0.5, originX: 'center', originY: 'center' }));
        });

        let yA = cy + 27.5*PX_PER_MM;
        groupElements.push(new fabric.Rect({ left: cx, top: yA, width: anchoBorne, height: 7*PX_PER_MM, fill: '#16a34a', stroke: '#14532d', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
        hardware.terminalsBottom.forEach((ref, i) => {
            let bx = inicioBorneX + (pasoBorne*i);
            groupElements.push(new fabric.Circle({ left: bx, top: yA, radius: 2*PX_PER_MM, fill: '#e2e8f0', stroke: '#334155', strokeWidth: 0.5, originX: 'center', originY: 'center', isConnectionNode: true, logicalRef: ref + "_A" }));
            groupElements.push(new fabric.Line([bx - 1.5*PX_PER_MM, yA, bx + 1.5*PX_PER_MM, yA], { stroke: '#475569', strokeWidth: 0.5, originX: 'center', originY: 'center' }));
        });

        let pluginGroup = new fabric.Group(groupElements, { 
            left: slotCenterX - (base.width/2), 
            top: slotCenterY - (base.height/2), 
            customType: `controlador_${modelId}`, 
            customName: defaultName, 
            isComponent: true, 
            textLabelRef: textLabelRef, 
            physicalData: { w: hardware.w, d: hardware.d, type: hardware.type, pluginSlots: 0 }, 
            hasControls: false,
            selectable: false, 
            parentPLC: plc,
            slotIndex: slotIndex
        });

        canvas.add(pluginGroup);
        pluginGroup.bringToFront();
        canvas.renderAll();
        if (typeof saveHistory === 'function') saveHistory();
        return;
    }

    // ==========================================
    // 2. LÓGICA DE CONTROLADORES BASE Y EXPANSIONES
    // ==========================================
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) { alert("Dibuja primero un Riel DIN horizontal."); return; }

    let vpt = canvas.viewportTransform;
    let cx = (canvas.width / 2 - vpt[4]) / vpt[0]; 
    let cy = (canvas.height / 2 - vpt[5]) / vpt[3];

    let groupElements = [];
    let wPx = hardware.w * PX_PER_MM;
    let hPx = hardware.d * PX_PER_MM;

    let defaultName = hardware.type === 'base' ? "PLC?" : "MOD?";
    let textLabelRef = null; 

    // --- FAMILIA ALLEN-BRADLEY ---
    if (hardware.brand === 'AB') {
        let bayW = 31.5 * PX_PER_MM; 
        let bayH = 62 * PX_PER_MM;
        let leftPanelW = (hardware.type === 'base') ? wPx - (hardware.pluginSlots * bayW) : wPx;
        let colorChasis = '#e2e8f0'; 

        // Función A: Dibuja Borneras Horizontales (PLCs Base)
        function dibujarBorneraAB(listaBornes, posX_centro, yVerde, yBlanca, ancho) {
            if (!listaBornes || listaBornes.length === 0) return;
            let paso = ancho / (listaBornes.length || 1);
            groupElements.push(new fabric.Rect({ left: posX_centro, top: yVerde, width: ancho, height: 10 * PX_PER_MM, fill: '#16a34a', stroke: '#14532d', strokeWidth: 1, originX: 'center', originY: 'center' }));
            groupElements.push(new fabric.Rect({ left: posX_centro, top: yBlanca, width: ancho, height: 4 * PX_PER_MM, fill: '#ffffff', stroke: '#cbd5e1', strokeWidth: 1, originX: 'center', originY: 'center' }));

            listaBornes.forEach((nombreTerminal, index) => {
                let px = posX_centro - (ancho/2) + (paso/2) + (paso * index);
                groupElements.push(new fabric.Text(nombreTerminal, { left: px, top: yBlanca, fontSize: 7, fill: '#0f172a', fontFamily: 'monospace', fontWeight: 'bold', originX: 'center', originY: 'center' }));
                
                let tornillo = new fabric.Circle({ left: px, top: yVerde, radius: 2.5 * PX_PER_MM, fill: '#e2e8f0', stroke: '#334155', strokeWidth: 1, originX: 'center', originY: 'center', isConnectionNode: true, logicalRef: nombreTerminal });
                groupElements.push(tornillo);
                groupElements.push(new fabric.Line([px - 1.5*PX_PER_MM, yVerde, px + 1.5*PX_PER_MM, yVerde], { stroke: '#475569', strokeWidth: 1, originX: 'center', originY: 'center' }));
            });
        }

        // Función B: Dibuja Borneras Verticales (Expansiones 2085)
        function dibujarBorneraVerticalAB(listaBornes, posX_centro, altura) {
            if (!listaBornes || listaBornes.length === 0) return;
            let anchoBlock = 9 * PX_PER_MM; 
            let wBlanca = 4 * PX_PER_MM;
            let yTop = cy - (altura / 2);
            
            groupElements.push(new fabric.Rect({ left: posX_centro, top: cy, width: anchoBlock, height: altura, fill: '#16a34a', stroke: '#14532d', strokeWidth: 1, originX: 'center', originY: 'center' }));
            groupElements.push(new fabric.Rect({ left: posX_centro - (anchoBlock/2) + (wBlanca/2), top: cy, width: wBlanca, height: altura - 2, fill: '#ffffff', stroke: '#cbd5e1', strokeWidth: 1, originX: 'center', originY: 'center' }));

            let paso = altura / listaBornes.length;
            
            listaBornes.forEach((nombreTerminal, index) => {
                let py = yTop + (paso / 2) + (paso * index);
                
                let txtX = posX_centro - (anchoBlock/2) + (wBlanca/2);
                groupElements.push(new fabric.Text(nombreTerminal, { 
                    left: txtX, top: py, 
                    fontSize: 5.5, fill: '#0f172a', fontFamily: 'monospace', fontWeight: 'bold', 
                    originX: 'center', originY: 'center', angle: -90 
                }));
                
                let tornX = posX_centro + (anchoBlock/2) - ((anchoBlock - wBlanca)/2);
                let tornillo = new fabric.Circle({ 
                    left: tornX, top: py, radius: 2.2 * PX_PER_MM, 
                    fill: '#e2e8f0', stroke: '#334155', strokeWidth: 1, 
                    originX: 'center', originY: 'center', 
                    isConnectionNode: true, logicalRef: nombreTerminal 
                });
                groupElements.push(tornillo);
                groupElements.push(new fabric.Line([tornX, py - 1.5*PX_PER_MM, tornX, py + 1.5*PX_PER_MM], { stroke: '#475569', strokeWidth: 0.5, originX: 'center', originY: 'center' }));
            });
        }

        if (hardware.type === 'base') {
            let base = new fabric.Rect({ left: cx, top: cy, width: wPx, height: hPx, fill: colorChasis, stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center' });
            groupElements.push(base);

            let leftStart = cx - (wPx/2);
            let pCenter = leftStart + (leftPanelW/2);

            dibujarBorneraAB(hardware.terminalsTop, cx, cy - 40*PX_PER_MM, cy - 33*PX_PER_MM, wPx);
            dibujarBorneraAB(hardware.terminalsBottom, cx, cy + 40*PX_PER_MM, cy + 33*PX_PER_MM, wPx);

            if (modelId.includes("820")) {
                textLabelRef = new fabric.Text(defaultName, { fontSize: 14, fill: '#0f172a', left: leftStart + 5, top: cy - 5 * PX_PER_MM, originX: 'left', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: '900'});                
                groupElements.push(textLabelRef);
                dibujarBorneraAB(hardware.terminalsMiddle, pCenter, cy - 26*PX_PER_MM, cy - 19*PX_PER_MM, leftPanelW);

                let panelRelieve = new fabric.Rect({ left: pCenter, top: cy + 8*PX_PER_MM, width: leftPanelW - 4, height: 44 * PX_PER_MM, fill: '#f8fafc', stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center' });
                groupElements.push(panelRelieve);

                let ledY = cy - 4*PX_PER_MM;
                for(let i=0; i<3; i++) {
                    groupElements.push(new fabric.Rect({ left: pCenter - 14, top: ledY + (i*8), width: 5, height: 5, fill: '#64748b', originX: 'center', originY: 'center' }));
                    groupElements.push(new fabric.Rect({ left: pCenter - 6, top: ledY + (i*8), width: 5, height: 5, fill: '#64748b', originX: 'center', originY: 'center' }));
                }

                groupElements.push(new fabric.Text("RUN\nFORCE\nENET", { left: pCenter, top: cy, fontSize: 5, fill: '#000', fontFamily: 'monospace', originX: 'left', originY: 'center' }));
                groupElements.push(new fabric.Text("AB Allen-Bradley", { left: pCenter, top: cy + 12*PX_PER_MM, fontSize: 7, fill: '#0f172a', fontFamily: FONT_FAMILY, fontWeight: '900', originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("Micro820", { left: pCenter, top: cy + 16*PX_PER_MM, fontSize: 10, fill: '#0f172a', fontFamily: FONT_FAMILY, fontWeight: '900', fontStyle: 'italic', originX: 'center', originY: 'center' }));
            } 
            else if (modelId.includes("850")) {
                textLabelRef = new fabric.Text(defaultName, { fontSize: 18, fill: '#0f172a', left: leftStart + 8, top: cy - 22 * PX_PER_MM, originX: 'left', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: '900'});
                groupElements.push(textLabelRef);

                groupElements.push(new fabric.Text("AB Allen-Bradley", { left: leftStart + 8, top: cy - 12 * PX_PER_MM, fontSize: 10, fill: '#64748b', fontFamily: FONT_FAMILY, fontWeight: '900', originX: 'left', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: leftStart + 15, top: cy + 2, width: 14 * PX_PER_MM, height: 16 * PX_PER_MM, fill: '#1e293b', rx: 1, ry: 1, originX: 'left', originY: 'center' }));
                groupElements.push(new fabric.Circle({ left: leftStart + 22 * PX_PER_MM, top: cy + 20 * PX_PER_MM, radius: 7 * PX_PER_MM, fill: '#e2e8f0', stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center' }));
                
                groupElements.push(new fabric.Text("Micro" + modelId.substring(5,8), { left: leftStart + 8, top: cy + 26 * PX_PER_MM, fontSize: 12, fill: '#0f172a', fontFamily: FONT_FAMILY, fontWeight: '900', originX: 'left', originY: 'center', fontStyle: 'italic' }));
            }

            let startBayX = cx - (wPx/2) + leftPanelW + (bayW/2);
            for(let i=0; i < hardware.pluginSlots; i++) {
                let bx = startBayX + (i * bayW);
                groupElements.push(new fabric.Rect({ left: bx, top: cy, width: bayW, height: bayH, fill: '#cbd5e1', stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("AB Allen-Bradley", { left: bx, top: cy - (bayH/2) + 6, fontSize: 6, fill: '#94a3b8', fontFamily: FONT_FAMILY, fontWeight: 'bold', originX: 'center', originY: 'center' }));
            }
        } 
        else if (hardware.type === 'expansion') {
            let base = new fabric.Rect({ left: cx, top: cy, width: wPx, height: hPx, fill: colorChasis, stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center' });
            groupElements.push(base);

            let panelW = wPx - 20 * PX_PER_MM;
            let panelRelieve = new fabric.Rect({ left: cx - 10*PX_PER_MM, top: cy, width: panelW, height: hPx - 10, fill: '#f8fafc', stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center' });
            groupElements.push(panelRelieve);
            
            groupElements.push(new fabric.Text("AB Allen-Bradley", { left: cx - (wPx/2) + 5, top: cy - (hPx/2) + 15, fontSize: 8, fill: '#64748b', fontFamily: FONT_FAMILY, fontWeight: '900', originX: 'left', originY: 'center' }));
            groupElements.push(new fabric.Text(modelId.replace('_', '-'), { left: cx - (wPx/2) + 5, top: cy - (hPx/2) + 25, fontSize: 10, fill: '#0f172a', fontFamily: 'monospace', fontWeight: 'bold', originX: 'left', originY: 'center' }));

            textLabelRef = new fabric.Text(defaultName, { fontSize: 14, fill: '#0f172a', left: cx - (wPx/2) + 5, top: cy - (hPx/2) + 40, originX: 'left', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: '900'});
            groupElements.push(textLabelRef);

            let ledX = cx - 1 * PX_PER_MM;
            let ledYStart = cy - 26 * PX_PER_MM;
            let ledPaso = 3.8 * PX_PER_MM;
            
            for (let i = 0; i <= 15; i++) {
                let py = ledYStart + (i * ledPaso);
                groupElements.push(new fabric.Rect({ left: ledX, top: py, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#e2e8f0', stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center', rx: 0.5, ry: 0.5 }));
                groupElements.push(new fabric.Text(i.toString(), { left: ledX + 3.5*PX_PER_MM, top: py, fontSize: 6, fill: '#64748b', fontFamily: 'monospace', fontWeight: 'bold', originX: 'left', originY: 'center' }));
            }

            let blockHeight = 80 * PX_PER_MM;
            let col1X = cx + 7.5 * PX_PER_MM;  
            let col2X = cx + 17 * PX_PER_MM;   

            dibujarBorneraVerticalAB(hardware.terminalsFront || [], col1X, blockHeight);
            dibujarBorneraVerticalAB(hardware.terminalsBack || [], col2X, blockHeight);
        }
    } 
    // --- FAMILIA SCHNEIDER MODICON ---
    // ==========================================
    else if (hardware.brand === 'Schneider') {
        let colorChasis = '#334155'; // Slate 700 (Gris oscuro característico)

        // FUNCIÓN: Dibuja las borneras negras modulares de Schneider (Ajustable a espacios angostos)
        function dibujarBorneraSchneider(listaBornes, posX_centro, posY, ancho, isTop) {
            if (!listaBornes || listaBornes.length === 0) return;
            
            // Si es un módulo de expansión estrecho (menor a 30mm), reducimos los márgenes
            let margen = ancho < (30 * PX_PER_MM) ? (2 * PX_PER_MM) : (6 * PX_PER_MM);
            let anchoBloque = ancho - margen; 
            let paso = anchoBloque / (listaBornes.length || 1);
            let altoBloque = 10 * PX_PER_MM;

            // Cuerpo negro sobresaliente
            groupElements.push(new fabric.Rect({ left: posX_centro, top: posY, width: anchoBloque, height: altoBloque, fill: '#171717', stroke: '#000000', strokeWidth: 1, originX: 'center', originY: 'center', rx: 1, ry: 1 }));

            let yTexto = isTop ? posY + (altoBloque/2) + 3.5*PX_PER_MM : posY - (altoBloque/2) - 3.5*PX_PER_MM;

            listaBornes.forEach((nombreTerminal, index) => {
                let px = posX_centro - (anchoBloque/2) + (paso/2) + (paso * index);
                
                // MAGIA: Si el espacio entre tornillos es muy pequeño, achicamos la fuente y el tornillo
                let fSize = paso < 12 ? 4.5 : 6.5; 
                let tRadius = paso < 12 ? 1.5 * PX_PER_MM : 2.5 * PX_PER_MM;

                groupElements.push(new fabric.Text(nombreTerminal, { left: px, top: yTexto, fontSize: fSize, fill: '#e2e8f0', fontFamily: 'monospace', fontWeight: 'bold', originX: 'center', originY: 'center' }));
                
                let tornillo = new fabric.Circle({ left: px, top: posY, radius: tRadius, fill: '#94a3b8', stroke: '#475569', strokeWidth: 1, originX: 'center', originY: 'center', isConnectionNode: true, logicalRef: nombreTerminal });
                groupElements.push(tornillo);
                groupElements.push(new fabric.Line([px - tRadius*0.7, posY, px + tRadius*0.7, posY], { stroke: '#334155', strokeWidth: 0.5, originX: 'center', originY: 'center', angle: 45 }));
            });
        }

        // 1. PLCs BASE (TM221, TM251, TM200)
        if (hardware.type === 'base') {
            // Chasis principal
            let base = new fabric.Rect({ 
                left: cx, top: cy, width: wPx, height: hPx, 
                fill: colorChasis, stroke: '#1e293b', strokeWidth: 1.5, 
                rx: 2, ry: 2, originX: 'center', originY: 'center' });
            groupElements.push(base);

            // Rejillas de ventilación superiores (Detalle estético)
            for(let i=0; i< (wPx/(6*PX_PER_MM)); i++) {
                let rejX = cx - (wPx/2) + 10 + (i*6*PX_PER_MM);
                if (rejX < cx + (wPx/2) - 10) {
                    groupElements.push(new fabric.Line([rejX, cy - (hPx/2) + 2, rejX, cy - (hPx/2) + 6], { stroke: '#1e293b', strokeWidth: 1.5, originX: 'center', originY: 'center' }));
                }
            }

            // Panel hundido central
            let panelCentro = new fabric.Rect({ 
                left: cx + 4*PX_PER_MM, top: cy, 
                width: wPx - 30*PX_PER_MM, height: hPx - 40*PX_PER_MM, 
                fill: '#1e293b', rx: 3, ry: 3, originX: 'center', originY: 'center' });
            groupElements.push(panelCentro);

            // Tapa de expansión lateral izquierda (Negra)
            groupElements.push(new fabric.Rect({ left: cx - (wPx/2) + 12*PX_PER_MM, top: cy, width: 14*PX_PER_MM, height: 40*PX_PER_MM, fill: '#0f172a', rx: 2, ry: 2, originX: 'center', originY: 'center' }));
            groupElements.push(new fabric.Rect({ left: cx - (wPx/2) + 16*PX_PER_MM, top: cy - 10*PX_PER_MM, width: 2*PX_PER_MM, height: 6*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center' })); 

            // Etiqueta Editable General (Por defecto arriba a la izquierda)
            textLabelRef = new fabric.Text(defaultName, { 
                fontSize: 16, fill: '#ffffff', 
                left: cx - (wPx/2) + 8*PX_PER_MM, top: cy - (hPx/2) + 15*PX_PER_MM, 
                originX: 'left', originY: 'center', 
                fontFamily: FONT_FAMILY, fontWeight: '900'
            });
            groupElements.push(textLabelRef);

            // === NUEVO: FUNCIÓN PARA BORNERAS BLANCAS (M200) ===
            function dibujarBorneraBlancaSchneider(listaBornes, posX_centro, posY, anchoBloque, isTop) {
                if (!listaBornes || listaBornes.length === 0) return;
                let paso = anchoBloque / (listaBornes.length || 1);
                let altoBloque = 12 * PX_PER_MM;

                // Cuerpo gris claro
                groupElements.push(new fabric.Rect({ left: posX_centro, top: posY, width: anchoBloque, height: altoBloque, fill: '#e2e8f0', stroke: '#94a3b8', strokeWidth: 1, originX: 'center', originY: 'center', rx: 1, ry: 1 }));
                
                // Efecto de relieve y profundidad para las borneras
                groupElements.push(new fabric.Rect({ left: posX_centro, top: posY + (isTop ? 2 : -2)*PX_PER_MM, width: anchoBloque, height: 6*PX_PER_MM, fill: '#cbd5e1', originX: 'center', originY: 'center' }));

                let yTexto = isTop ? posY + (altoBloque/2) + 3*PX_PER_MM : posY - (altoBloque/2) - 3*PX_PER_MM;

                listaBornes.forEach((nombreTerminal, index) => {
                    let px = posX_centro - (anchoBloque/2) + (paso/2) + (paso * index);
                    
                    groupElements.push(new fabric.Text(nombreTerminal, { left: px, top: yTexto, fontSize: 10.0, fill: '#e2e8f0', fontFamily: 'monospace', fontWeight: 'bold', originX: 'center', originY: 'center' }));
                    
                    let tornillo = new fabric.Circle({ 
                        left: px, 
                        top: posY, 
                        radius: 2.5 * PX_PER_MM, 
                        fill: '#f8fafc', stroke: '#64748b', strokeWidth: 1, originX: 'center', originY: 'center', isConnectionNode: true, logicalRef: nombreTerminal });
                    groupElements.push(tornillo);
                    groupElements.push(new fabric.Line([px - 1.5*PX_PER_MM, posY, px + 1.5*PX_PER_MM, posY], { stroke: '#475569', strokeWidth: 1, originX: 'center', originY: 'center', angle: 45 }));
                });
            }

            // =====================================
            // ESPECÍFICO: TM221CE16T
            // =====================================
            if (modelId === 'TM221CE16T') {
                textLabelRef.set({ left: cx - (wPx/2) + 6*PX_PER_MM, top: cy - 25*PX_PER_MM, fontSize: 13 });

                let ethX = cx - 10*PX_PER_MM; let ethY = cy + 13*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: ethX, top: ethY, width: 14*PX_PER_MM, height: 14*PX_PER_MM, fill: 'transparent', stroke: '#22c55e', strokeWidth: 1.5, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: ethX, top: ethY, width: 10*PX_PER_MM, height: 10*PX_PER_MM, fill: '#000000', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: ethX - 3*PX_PER_MM, top: ethY + 6*PX_PER_MM, width: 2*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#22c55e', originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Rect({ left: ethX + 3*PX_PER_MM, top: ethY + 6*PX_PER_MM, width: 2*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#eab308', originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Text("Ethernet", { left: ethX - 9*PX_PER_MM, top: ethY, fontSize: 5, fill: '#22c55e', angle: -90, originX: 'center', originY: 'center', fontFamily: 'monospace' }));

                let serX = cx - 10*PX_PER_MM; let serY = cy - 4*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: serX, top: serY, width: 12*PX_PER_MM, height: 12*PX_PER_MM, fill: '#334155', stroke: '#0f172a', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: serX, top: serY, width: 8*PX_PER_MM, height: 8*PX_PER_MM, fill: '#000000', originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("Serial \u2304", { left: serX, top: serY - 8*PX_PER_MM, fontSize: 6, fill: '#94a3b8', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));
                groupElements.push(new fabric.Text("Analog IN", { left: serX, top: serY - 14*PX_PER_MM, fontSize: 6, fill: '#94a3b8', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));

                let infoX = cx + 28*PX_PER_MM;
                groupElements.push(new fabric.Text("M221", { left: infoX, top: cy - 14*PX_PER_MM, fontSize: 13, fill: '#e2e8f0', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
                groupElements.push(new fabric.Text("TM221CE16T", { left: infoX, top: cy - 9*PX_PER_MM, fontSize: 7.5, fill: '#e2e8f0', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                groupElements.push(new fabric.Text("Tr OUT Source", { left: infoX, top: cy - 5*PX_PER_MM, fontSize: 6.5, fill: '#e2e8f0', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));
                groupElements.push(new fabric.Text("Schneider\nElectric", { left: infoX, top: cy + 14*PX_PER_MM, fontSize: 9, fill: '#ffffff', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));

                let ledY = cy + 5*PX_PER_MM;
                let ledLabels = ['PWR', 'RUN', 'ERR', 'SD', 'BAT', 'SL'];
                ledLabels.forEach((lbl, i) => {
                    let lx = infoX - 10*PX_PER_MM + (i * 3.5*PX_PER_MM);
                    groupElements.push(new fabric.Text(lbl, { left: lx, top: ledY - 3*PX_PER_MM, fontSize: 4.5, fill: '#cbd5e1', originX: 'center', originY: 'center', angle: -90, fontFamily: 'monospace' }));
                    groupElements.push(new fabric.Rect({ left: lx, top: ledY + 3*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center' }));
                });
            } 
            
            // =====================================
            // ESPECÍFICO: TM251MESC
            // =====================================
            else if (modelId === 'TM251MESC') {
                textLabelRef.set({ left: cx - (wPx/2) + 6*PX_PER_MM, top: cy - 35*PX_PER_MM, fontSize: 13 });

                let leftColX = cx - 12 * PX_PER_MM; let rightColX = cx + 13 * PX_PER_MM;

                groupElements.push(new fabric.Rect({ left: leftColX - 5*PX_PER_MM, top: cy - 28*PX_PER_MM, width: 3*PX_PER_MM, height: 4*PX_PER_MM, fill: '#000000', originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("RUN\nSTOP", { left: leftColX - 5*PX_PER_MM, top: cy - 23*PX_PER_MM, fontSize: 4, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));

                let serY = cy - 14*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: leftColX, top: serY, width: 12*PX_PER_MM, height: 12*PX_PER_MM, fill: '#334155', stroke: '#0f172a', strokeWidth: 1, rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: leftColX, top: serY, width: 8*PX_PER_MM, height: 8*PX_PER_MM, fill: '#000000', originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("Serial", { left: leftColX, top: serY - 8*PX_PER_MM, fontSize: 6, fill: '#e2e8f0', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));

                let ethY_center = cy + 10*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: leftColX, top: ethY_center, width: 16*PX_PER_MM, height: 28*PX_PER_MM, fill: '#22c55e', rx: 2, ry: 2, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("Ethernet", { left: leftColX, top: ethY_center - 16*PX_PER_MM, fontSize: 6, fill: '#22c55e', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));

                [-6, 6].forEach(offset => {
                    let ethY = ethY_center + (offset * PX_PER_MM);
                    groupElements.push(new fabric.Rect({ left: leftColX, top: ethY, width: 12*PX_PER_MM, height: 11*PX_PER_MM, fill: '#334155', originX: 'center', originY: 'center', rx:1, ry:1 }));
                    groupElements.push(new fabric.Rect({ left: leftColX, top: ethY, width: 8*PX_PER_MM, height: 7*PX_PER_MM, fill: '#000000', originX: 'center', originY: 'center' }));
                });

                let canX = rightColX; let canY = cy + 18*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: canX, top: canY, width: 14*PX_PER_MM, height: 9*PX_PER_MM, fill: '#94a3b8', stroke: '#cbd5e1', strokeWidth: 1, rx: 2, ry: 2, originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Rect({ left: canX, top: canY, width: 10*PX_PER_MM, height: 5*PX_PER_MM, fill: '#b45309', originX: 'center', originY: 'center' })); 
                for(let p=0; p<5; p++) groupElements.push(new fabric.Circle({ left: canX - 3.5*PX_PER_MM + (p*1.75*PX_PER_MM), top: canY - 1*PX_PER_MM, radius: 0.5*PX_PER_MM, fill: '#fbbf24', originX: 'center', originY: 'center' }));
                for(let p=0; p<4; p++) groupElements.push(new fabric.Circle({ left: canX - 2.6*PX_PER_MM + (p*1.75*PX_PER_MM), top: canY + 1*PX_PER_MM, radius: 0.5*PX_PER_MM, fill: '#fbbf24', originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Circle({ left: canX - 5.5*PX_PER_MM, top: canY, radius: 1*PX_PER_MM, fill: '#e2e8f0', stroke: '#64748b', strokeWidth: 0.5, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Circle({ left: canX + 5.5*PX_PER_MM, top: canY, radius: 1*PX_PER_MM, fill: '#e2e8f0', stroke: '#64748b', strokeWidth: 0.5, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("CANopen", { left: canX + 11*PX_PER_MM, top: canY, fontSize: 6, fill: '#e2e8f0', angle: -90, originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));

                let panelLedsY = cy - 16*PX_PER_MM; let panelLedsX = cx + 11*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: panelLedsX, top: panelLedsY, width: 22*PX_PER_MM, height: 38*PX_PER_MM, fill: '#1e293b', stroke: '#0f172a', strokeWidth: 1, rx: 3, ry: 3, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: panelLedsX + 7*PX_PER_MM, top: panelLedsY, width: 8*PX_PER_MM, height: 36*PX_PER_MM, fill: '#0f172a', rx: 2, ry: 2, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: panelLedsX + 9*PX_PER_MM, top: panelLedsY - 12*PX_PER_MM, width: 2*PX_PER_MM, height: 4*PX_PER_MM, fill: '#334155', originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Text("M251", { left: panelLedsX + 1*PX_PER_MM, top: panelLedsY - 10*PX_PER_MM, fontSize: 8, fill: '#e2e8f0', angle: -90, originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
                groupElements.push(new fabric.Text("TM251MESC", { left: panelLedsX + 4*PX_PER_MM, top: panelLedsY, fontSize: 6, fill: '#94a3b8', angle: -90, originX: 'center', originY: 'center', fontFamily: 'monospace' }));

                let leds = ['PWR', 'RUN', 'ERR', 'I/O', 'SD', 'BAT', 'ETH', 'SL', 'TM4', 'CAN_R', 'CAN_E'];
                let ledStartY = panelLedsY - 15*PX_PER_MM; let ledStep = 3 * PX_PER_MM;
                leds.forEach((lbl, i) => {
                    let ly = ledStartY + (i * ledStep);
                    groupElements.push(new fabric.Rect({ left: panelLedsX - 8*PX_PER_MM, top: ly, width: 2*PX_PER_MM, height: 1.2*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center' }));
                    groupElements.push(new fabric.Text(lbl, { left: panelLedsX - 5*PX_PER_MM, top: ly, fontSize: 3.5, fill: '#cbd5e1', originX: 'left', originY: 'center', fontFamily: 'monospace' }));
                });

                groupElements.push(new fabric.Text("Schneider\nElectric", { left: rightColX + 4*PX_PER_MM, top: cy + 34*PX_PER_MM, fontSize: 7.5, fill: '#ffffff', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
            }

            // =====================================
            // ESPECÍFICO: TM200C16R
            // =====================================
            else if (modelId === 'TM200C16R') {
                // Etiqueta reubicada abajo a la izquierda (en el espacio vacío del QR)
                textLabelRef.set({ left: cx - (wPx/2) + 8*PX_PER_MM, top: cy + 15*PX_PER_MM, fontSize: 13 });

                let pCenterW = wPx - 40*PX_PER_MM;
                let pX = cx + 8*PX_PER_MM;
                
                // Líneas divisorias de las tapas frontales
                groupElements.push(new fabric.Line([pX, cy - 20*PX_PER_MM, pX, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Line([pX + 22*PX_PER_MM, cy - 20*PX_PER_MM, pX + 22*PX_PER_MM, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));

                groupElements.push(new fabric.Text("TM200C16R", { left: pX - (pCenterW/2) + 5*PX_PER_MM, top: cy - 18*PX_PER_MM, fontSize: 11, fill: '#e2e8f0', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
                groupElements.push(new fabric.Text("Relay OUT", { left: pX - (pCenterW/2) + 5*PX_PER_MM, top: cy - 14*PX_PER_MM, fontSize: 8, fill: '#cbd5e1', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));

                // Matriz de LEDs (Elevada y con textos más grandes)
                let ledStartX = pX - (pCenterW/2) + 5*PX_PER_MM;
                let ledBaseY = cy - 8*PX_PER_MM; // <-- Esta variable eleva todo el bloque en conjunto

                groupElements.push(new fabric.Text("IN", { left: ledStartX - 7*PX_PER_MM, top: ledBaseY, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let i=0; i<4; i++) {
                    groupElements.push(new fabric.Rect({ left: ledStartX + (i*4*PX_PER_MM), top: ledBaseY - 2*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: ledStartX + (i*4*PX_PER_MM), top: ledBaseY, fontSize: 6, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }
                for(let i=4; i<8; i++) {
                    groupElements.push(new fabric.Rect({ left: ledStartX + ((i-4)*4*PX_PER_MM), top: ledBaseY + 3*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: ledStartX + ((i-4)*4*PX_PER_MM), top: ledBaseY + 5*PX_PER_MM, fontSize: 6, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }
                groupElements.push(new fabric.Rect({ left: ledStartX, top: ledBaseY + 8*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                groupElements.push(new fabric.Text("8", { left: ledStartX, top: ledBaseY + 10*PX_PER_MM, fontSize: 6, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));

                let sysLabels = ['PWR', 'RUN', 'ERR', 'SD', 'SL', 'BAT'];
                let sysStartX = ledStartX;
                groupElements.push(new fabric.Text("SYS", { left: sysStartX - 9*PX_PER_MM, top: ledBaseY + 15*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let i=0; i<6; i++) {
                    groupElements.push(new fabric.Rect({ left: sysStartX + (i*5*PX_PER_MM), top: ledBaseY + 14*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(sysLabels[i], { left: sysStartX + (i*5*PX_PER_MM), top: ledBaseY + 17*PX_PER_MM, fontSize: 5.5, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }

                groupElements.push(new fabric.Text("OUT", { left: sysStartX - 9*PX_PER_MM, top: ledBaseY + 22*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let i=0; i<4; i++) {
                    groupElements.push(new fabric.Rect({ left: sysStartX + (i*4*PX_PER_MM), top: ledBaseY + 21*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: sysStartX + (i*4*PX_PER_MM), top: ledBaseY + 23*PX_PER_MM, fontSize: 6, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }
                for(let i=4; i<7; i++) {
                    groupElements.push(new fabric.Rect({ left: sysStartX + ((i-4)*4*PX_PER_MM), top: ledBaseY + 26*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: sysStartX + ((i-4)*4*PX_PER_MM), top: ledBaseY + 28*PX_PER_MM, fontSize: 6, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }

                // Micro SD Slot - Pegado a la derecha
                let sdX = cx + (wPx/2) - 14*PX_PER_MM;
                let sdY = cy - (hPx/2) + 8*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: sdX, top: sdY, width: 14*PX_PER_MM, height: 8*PX_PER_MM, fill: '#1e293b', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("micro\nSD", { left: sdX, top: sdY, fontSize: 8, fill: '#e2e8f0', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));

                // Logo Schneider
                groupElements.push(new fabric.Text("Schneider\nElectric", { left: cx + (wPx/2) - 18*PX_PER_MM, top: cy + 18*PX_PER_MM, fontSize: 9, fill: '#ffffff', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
            }

            // =====================================
            // ESPECÍFICO: TM200CE24R
            // =====================================
            else if (modelId === 'TM200CE24R') {
                let leftStart = cx - (wPx/2);
                
                // 1. Etiqueta PLC (Movida a la zona vacía inferior izquierda, debajo del Ethernet)
                textLabelRef.set({ left: leftStart + 8*PX_PER_MM, top: cy + 15*PX_PER_MM, fontSize: 13 });

                // 2. Ethernet Port (Alineado estrictamente en la primera columna)
                let ethX = leftStart + 18*PX_PER_MM;
                let ethY = cy - 5*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: ethX, top: ethY, width: 22*PX_PER_MM, height: 20*PX_PER_MM, fill: 'transparent', stroke: '#22c55e', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: ethX, top: ethY - 2*PX_PER_MM, width: 12*PX_PER_MM, height: 10*PX_PER_MM, fill: '#000000', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: ethX - 4*PX_PER_MM, top: ethY + 5*PX_PER_MM, width: 2.5*PX_PER_MM, height: 2*PX_PER_MM, fill: '#22c55e', originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Rect({ left: ethX + 4*PX_PER_MM, top: ethY + 5*PX_PER_MM, width: 2.5*PX_PER_MM, height: 2*PX_PER_MM, fill: '#eab308', originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Text("ETHERNET", { left: ethX, top: ethY + 12*PX_PER_MM, fontSize: 6, fill: '#22c55e', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));

                // 3. Líneas de separación de paneles
                let line1X = leftStart + 35*PX_PER_MM;
                let line2X = leftStart + 80*PX_PER_MM;
                let line3X = leftStart + 105*PX_PER_MM; // Para la tapa derecha extra
                
                groupElements.push(new fabric.Line([line1X, cy - 20*PX_PER_MM, line1X, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Line([line2X, cy - 20*PX_PER_MM, line2X, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Line([line3X, cy - 20*PX_PER_MM, line3X, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));

                // Textos del panel central
                let pTextX = leftStart + 38*PX_PER_MM; 
                groupElements.push(new fabric.Text("TM200CE24R", { left: pTextX, top: cy - 20*PX_PER_MM, fontSize: 11, fill: '#e2e8f0', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
                groupElements.push(new fabric.Text("Relay OUT", { left: pTextX, top: cy - 15*PX_PER_MM, fontSize: 8, fill: '#cbd5e1', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));

                // 4. Matriz de LEDs (Ajustamos espaciado a 3.5mm para que no crucen la línea 2)
                let ledStartX = pTextX + 8*PX_PER_MM;
                let ledBaseY = cy - 8*PX_PER_MM; 
                let ledPaso = 3.5 * PX_PER_MM; 

                groupElements.push(new fabric.Text("IN", { left: ledStartX - 6*PX_PER_MM, top: ledBaseY + 2*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let i=0; i<8; i++) { // IN 0-7
                    groupElements.push(new fabric.Rect({ left: ledStartX + (i*ledPaso), top: ledBaseY - 2*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: ledStartX + (i*ledPaso), top: ledBaseY, fontSize: 7, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }
                for(let i=8; i<14; i++) { // IN 8-13
                    groupElements.push(new fabric.Rect({ left: ledStartX + ((i-8)*ledPaso), top: ledBaseY + 3*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: ledStartX + ((i-8)*ledPaso), top: ledBaseY + 5*PX_PER_MM, fontSize: 7, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }

                // SYS
                let sysLabels = ['PWR', 'RUN', 'ERR', 'SD', 'SL', 'BAT'];
                groupElements.push(new fabric.Text("SYS", { left: ledStartX - 6*PX_PER_MM, top: ledBaseY + 13*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let i=0; i<6; i++) {
                    groupElements.push(new fabric.Rect({ left: ledStartX + (i*ledPaso), top: ledBaseY + 12*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(sysLabels[i], { left: ledStartX + (i*ledPaso), top: ledBaseY + 15*PX_PER_MM, fontSize: 7, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }

                // OUT
                groupElements.push(new fabric.Text("OUT", { left: ledStartX - 6*PX_PER_MM, top: ledBaseY + 22*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let i=0; i<8; i++) { // OUT 0-7
                    groupElements.push(new fabric.Rect({ left: ledStartX + (i*ledPaso), top: ledBaseY + 21*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: ledStartX + (i*ledPaso), top: ledBaseY + 23*PX_PER_MM, fontSize: 7, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }
                for(let i=8; i<10; i++) { // OUT 8-9
                    groupElements.push(new fabric.Rect({ left: ledStartX + ((i-8)*ledPaso), top: ledBaseY + 26*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(i.toString(), { left: ledStartX + ((i-8)*ledPaso), top: ledBaseY + 28*PX_PER_MM, fontSize: 7, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }

                // Micro SD Slot - Pegado a la derecha
                let sdX = leftStart + 115*PX_PER_MM;
                let sdY = cy - (hPx/2) + 8*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: sdX, top: sdY, width: 14*PX_PER_MM, height: 8*PX_PER_MM, fill: '#1e293b', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("micro\nSD", { left: sdX, top: sdY, fontSize: 4, fill: '#e2e8f0', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));

                // Logo Schneider
                groupElements.push(new fabric.Text("Schneider\nElectric", { left: leftStart + 112*PX_PER_MM, top: cy + 18*PX_PER_MM, fontSize: 9, fill: '#ffffff', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
            }

            // =====================================
            // ESPECÍFICO: TM200CE40R
            // =====================================
            else if (modelId === 'TM200CE40R') {
                let leftStart = cx - (wPx/2);
                
                // Etiqueta PLC
                textLabelRef.set({ left: leftStart + 8*PX_PER_MM, top: cy + 15*PX_PER_MM, fontSize: 13, originX: 'left' });

                // Ethernet Port (Misma posición relativa que el 24R)
                let ethX = leftStart + 22*PX_PER_MM;
                let ethY = cy - 5*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: ethX, top: ethY, width: 22*PX_PER_MM, height: 20*PX_PER_MM, fill: 'transparent', stroke: '#22c55e', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: ethX, top: ethY - 2*PX_PER_MM, width: 12*PX_PER_MM, height: 10*PX_PER_MM, fill: '#000000', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Rect({ left: ethX - 4*PX_PER_MM, top: ethY + 5*PX_PER_MM, width: 2.5*PX_PER_MM, height: 2*PX_PER_MM, fill: '#22c55e', originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Rect({ left: ethX + 4*PX_PER_MM, top: ethY + 5*PX_PER_MM, width: 2.5*PX_PER_MM, height: 2*PX_PER_MM, fill: '#eab308', originX: 'center', originY: 'center' })); 
                groupElements.push(new fabric.Text("ETHERNET", { left: ethX, top: ethY + 12*PX_PER_MM, fontSize: 6, fill: '#22c55e', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));

                // Líneas de separación de paneles (Acomodadas al ancho de 175)
                let line1X = leftStart + 43*PX_PER_MM; // Fin de Ethernet
                let line2X = leftStart + 88*PX_PER_MM; // Fin de LEDs
                let line3X = leftStart + 133*PX_PER_MM; // División de las 2 tapas vacías
                
                groupElements.push(new fabric.Line([line1X, cy - 20*PX_PER_MM, line1X, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Line([line2X, cy - 20*PX_PER_MM, line2X, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Line([line3X, cy - 20*PX_PER_MM, line3X, cy + 20*PX_PER_MM], { stroke: '#0f172a', strokeWidth: 1, originX: 'center', originY: 'center' }));

                // Panel Central de Diagnóstico
                let panelStartX = leftStart + 45*PX_PER_MM;
                let panelWidth = 126 * PX_PER_MM; // Hasta la SD
                groupElements.push(new fabric.Rect({ left: panelStartX + panelWidth/2, top: cy, width: panelWidth, height: hPx - 40*PX_PER_MM, fill: '#1e293b', rx: 3, ry: 3, originX: 'center', originY: 'center' }));

                groupElements.push(new fabric.Text("TM200CE40R", { left: panelStartX + 3*PX_PER_MM, top: cy -18*PX_PER_MM, fontSize: 11, fill: '#e2e8f0', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
                groupElements.push(new fabric.Text("Relay OUT", { left: panelStartX + 3*PX_PER_MM, top: cy - 15*PX_PER_MM, fontSize: 8, fill: '#cbd5e1', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));

                // Gran Matriz de LEDs (3 filas IN, 1 fila SYS, 2 filas OUT)
                let ledStartX = panelStartX + 12*PX_PER_MM;
                let ledBaseY = cy - 11*PX_PER_MM; 
                let ledPaso = 3.5 * PX_PER_MM; 

                // --- 24 Entradas (IN) ---
                groupElements.push(new fabric.Text("IN", { left: ledStartX - 6*PX_PER_MM, top: ledBaseY + 4*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let r=0; r<3; r++) {
                    for(let i=0; i<8; i++) {
                        let n = r*8 + i;
                        groupElements.push(new fabric.Rect({ left: ledStartX + (i*ledPaso), top: ledBaseY + (r*5)*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                        groupElements.push(new fabric.Text(n.toString(), { left: ledStartX + (i*ledPaso), top: ledBaseY + (r*5 + 2)*PX_PER_MM, fontSize: 5, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                    }
                }

                // --- Sistema (SYS) ---
                let sysY = ledBaseY + 16*PX_PER_MM;
                let sysLabels = ['PWR', 'RUN', 'ERR', 'SD', 'SL', 'BAT'];
                groupElements.push(new fabric.Text("SYS", { left: ledStartX - 6*PX_PER_MM, top: sysY + 1*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let i=0; i<6; i++) {
                    groupElements.push(new fabric.Rect({ left: ledStartX + (i*ledPaso), top: sysY, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                    groupElements.push(new fabric.Text(sysLabels[i], { left: ledStartX + (i*ledPaso), top: sysY + 3*PX_PER_MM, fontSize: 5, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                }

                // --- 16 Salidas (OUT) ---
                let outY = sysY + 8*PX_PER_MM;
                groupElements.push(new fabric.Text("OUT", { left: ledStartX - 6*PX_PER_MM, top: outY + 3*PX_PER_MM, fontSize: 7, fill: '#94a3b8', originX: 'left', originY: 'center', fontFamily: FONT_FAMILY }));
                for(let r=0; r<2; r++) {
                    for(let i=0; i<8; i++) {
                        let n = r*8 + i;
                        groupElements.push(new fabric.Rect({ left: ledStartX + (i*ledPaso), top: outY + (r*5)*PX_PER_MM, width: 2.5*PX_PER_MM, height: 1.5*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center', rx:0.5, ry:0.5 }));
                        groupElements.push(new fabric.Text(n.toString(), { left: ledStartX + (i*ledPaso), top: outY + (r*5 + 2)*PX_PER_MM, fontSize: 5, fill: '#cbd5e1', originX: 'center', originY: 'center', fontFamily: 'monospace' }));
                    }
                }

                // SD y Logo
                let sdX = leftStart + 160*PX_PER_MM;
                let sdY = cy - (hPx/2) + 8*PX_PER_MM;
                groupElements.push(new fabric.Rect({ left: sdX, top: sdY, width: 14*PX_PER_MM, height: 8*PX_PER_MM, fill: '#1e293b', rx: 1, ry: 1, originX: 'center', originY: 'center' }));
                groupElements.push(new fabric.Text("micro\nSD", { left: sdX, top: sdY, fontSize: 4, fill: '#e2e8f0', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY }));
                groupElements.push(new fabric.Text("Schneider\nElectric", { left: leftStart + 158*PX_PER_MM, top: cy + 18*PX_PER_MM, fontSize: 9, fill: '#ffffff', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
            }

            // =====================================
            // LÓGICA INTELIGENTE DE BORNERAS
            // =====================================
            if (modelId === 'TM221CE16T') {
                let topW = wPx - 16 * PX_PER_MM; 
                let botW = wPx - 16 * PX_PER_MM;
                dibujarBorneraSchneider(hardware.terminalsTop, cx + 4*PX_PER_MM, cy - (hPx/2) + 6*PX_PER_MM, topW, true);
                dibujarBorneraSchneider(hardware.terminalsBottom, cx + 4*PX_PER_MM, cy + (hPx/2) - 6*PX_PER_MM, botW, false);
            }
            else if (modelId === 'TM251MESC') {
                let termW_bot = 28 * PX_PER_MM; 
                let termX_bot = cx - (13 * PX_PER_MM); 
                dibujarBorneraSchneider(hardware.terminalsTop, cx, cy - (hPx/2) + 5*PX_PER_MM, wPx, true);
                dibujarBorneraSchneider(hardware.terminalsBottom, termX_bot, cy + (hPx/2) - 5*PX_PER_MM, termW_bot, false);
            } 
            else if (modelId === 'TM200C16R') {
                // Bornera Superior recortada (alineada a la izquierda)
                let topW = 76 * PX_PER_MM;
                let topX = cx - (wPx/2) + (topW/2) + 6*PX_PER_MM;
                dibujarBorneraBlancaSchneider(hardware.terminalsTop, topX, cy - (hPx/2) + 6*PX_PER_MM, topW, true);

                // Borneras Inferiores separadas en 3 bloques (3, 4 y 9 bornes)
                let b1 = hardware.terminalsBottom.slice(0, 3);
                let b2 = hardware.terminalsBottom.slice(3, 7);
                let b3 = hardware.terminalsBottom.slice(7, 16);

                let botY = cy + (hPx/2) - 6*PX_PER_MM;
                let gap = 2 * PX_PER_MM; // Espacio entre bloques
                
                let w1 = 20 * PX_PER_MM; 
                let w2 = 26 * PX_PER_MM;
                let w3 = 54 * PX_PER_MM;

                let x1 = cx - (wPx/2) + (w1/2) + 4*PX_PER_MM;
                let x2 = x1 + (w1/2) + gap + (w2/2);
                let x3 = x2 + (w2/2) + gap + (w3/2);

                dibujarBorneraBlancaSchneider(b1, x1, botY, w1, false);
                dibujarBorneraBlancaSchneider(b2, x2, botY, w2, false);
                dibujarBorneraBlancaSchneider(b3, x3, botY, w3, false);
            }
            else if (modelId === 'TM200CE24R') {
                let leftStart = cx - (wPx/2);
                let gap = 2 * PX_PER_MM;

                // 5. Ajuste matemático estricto para las borneras (Ancho Total = 130)
                
                // Arriba: Separado en 2 bloques (11 bornes y 7 bornes)
                let top1 = hardware.terminalsTop.slice(0, 11);
                let top2 = hardware.terminalsTop.slice(11, 18);
                
                // Ancho disponible = 130 - 6 (margen izq) - 12 (espacio SD) = 112
                let tw1 = 58 * PX_PER_MM;
                let tw2 = 38 * PX_PER_MM;

                let tx1 = leftStart + 6*PX_PER_MM + (tw1/2);
                let tx2 = leftStart + 6*PX_PER_MM + tw1 + gap + (tw2/2);

                let topY = cy - (hPx/2) + 6*PX_PER_MM;
                dibujarBorneraBlancaSchneider(top1, tx1, topY, tw1, true);
                dibujarBorneraBlancaSchneider(top2, tx2, topY, tw2, true);

                // Abajo: Separado en 3 bloques (3, 4 y 14 bornes)
                let bot1 = hardware.terminalsBottom.slice(0, 3);
                let bot2 = hardware.terminalsBottom.slice(3, 7);
                let bot3 = hardware.terminalsBottom.slice(7, 21);

                // Ancho disponible = 130 - 2 (izq) - 2 (der) = 126
                // Descontando Gaps (4), nos quedan 122 libres.
                let bw1 = 18 * PX_PER_MM; 
                let bw2 = 24 * PX_PER_MM;
                let bw3 = 80 * PX_PER_MM; 

                let bx1 = leftStart + 2*PX_PER_MM + (bw1/2);
                let bx2 = leftStart + 2*PX_PER_MM + bw1 + gap + (bw2/2);
                let bx3 = leftStart + 2*PX_PER_MM + bw1 + gap + bw2 + gap + (bw3/2);

                let botY = cy + (hPx/2) - 6*PX_PER_MM;
                dibujarBorneraBlancaSchneider(bot1, bx1, botY, bw1, false);
                dibujarBorneraBlancaSchneider(bot2, bx2, botY, bw2, false);
                dibujarBorneraBlancaSchneider(bot3, bx3, botY, bw3, false);
            }
            else if (modelId === 'TM200CE40R') {
                let leftStart = cx - (wPx/2);
                let gap = 2 * PX_PER_MM;

                // Arriba: Separado en 2 bloques (18 bornes y 10 bornes)
                let top1 = hardware.terminalsTop.slice(0, 11);
                let top2 = hardware.terminalsTop.slice(11, 28);
                
                let tw1 = 57 * PX_PER_MM;
                let tw2 = 87 * PX_PER_MM;

                let tx1 = leftStart + 6*PX_PER_MM + (tw1/2);
                let tx2 = leftStart + 6*PX_PER_MM + tw1 + gap + (tw2/2);

                let topY = cy - (hPx/2) + 6*PX_PER_MM;
                dibujarBorneraBlancaSchneider(top1, tx1, topY, tw1, true);
                dibujarBorneraBlancaSchneider(top2, tx2, topY, tw2, true);

                // Abajo: Separado en 4 bloques (Alimentación: 3, Serial: 4, Relés A: 12, Relés B: 10)
                let bot1 = hardware.terminalsBottom.slice(0, 3);
                let bot2 = hardware.terminalsBottom.slice(3, 7);
                let bot3 = hardware.terminalsBottom.slice(7, 19);
                let bot4 = hardware.terminalsBottom.slice(19, 29);

                let bw1 = 18 * PX_PER_MM; 
                let bw2 = 24 * PX_PER_MM;
                let bw3 = 68 * PX_PER_MM; 
                let bw4 = 55 * PX_PER_MM; 

                let bx1 = leftStart + 2*PX_PER_MM + (bw1/2);
                let bx2 = leftStart + 2*PX_PER_MM + bw1 + gap + (bw2/2);
                let bx3 = leftStart + 2*PX_PER_MM + bw1 + gap + bw2 + gap + (bw3/2);
                let bx4 = leftStart + 2*PX_PER_MM + bw1 + gap + bw2 + gap + bw3 + gap + (bw4/2);

                let botY = cy + (hPx/2) - 6*PX_PER_MM;
                dibujarBorneraBlancaSchneider(bot1, bx1, botY, bw1, false);
                dibujarBorneraBlancaSchneider(bot2, bx2, botY, bw2, false);
                dibujarBorneraBlancaSchneider(bot3, bx3, botY, bw3, false);
                dibujarBorneraBlancaSchneider(bot4, bx4, botY, bw4, false);
            }
        }
        
            // =====================================
            // 2. MÓDULOS DE EXPANSIÓN (TM3...)
            // =====================================
            else if (hardware.type === 'expansion') {
                let leftStart = cx - (wPx/2);
                
                // Chasis principal
                let base = new fabric.Rect({ left: cx, top: cy, width: wPx, height: hPx, fill: colorChasis, stroke: '#1e293b', strokeWidth: 1.5, rx: 2, ry: 2, originX: 'center', originY: 'center' });
                groupElements.push(base);

                // Conector lateral de expansión (El enganche negro a la izquierda)
                groupElements.push(new fabric.Rect({ left: leftStart + 1*PX_PER_MM, top: cy, width: 2*PX_PER_MM, height: 20*PX_PER_MM, fill: '#0f172a', originX: 'center', originY: 'center' }));

                // Panel frontal en relieve
                let panelCentro = new fabric.Rect({ left: cx, top: cy, width: wPx - 4*PX_PER_MM, height: hPx - 8*PX_PER_MM, fill: '#1e293b', rx: 2, ry: 2, originX: 'center', originY: 'center' });
                groupElements.push(panelCentro);

                // Etiqueta Editable
                textLabelRef = new fabric.Text(defaultName, { fontSize: 14, fill: '#ffffff', left: leftStart + 4*PX_PER_MM, top: cy - 34*PX_PER_MM, originX: 'left', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: '900'});
                groupElements.push(textLabelRef);

                // Nombre del Modelo
                let formattedModel = modelId.replace('TM3', 'TM3 ');
                groupElements.push(new fabric.Text(formattedModel, { left: leftStart + 4*PX_PER_MM, top: cy - 30*PX_PER_MM, fontSize: 8, fill: '#cbd5e1', originX: 'left', originY: 'center', fontFamily: 'monospace' }));

                // === NUEVO: MOTOR DE BORNERAS VERTICALES SCHNEIDER ===
                function dibujarBorneraVerticalSchneider(listaBornes, posX_centro, yTop, altura) {
                    if (!listaBornes || listaBornes.length === 0) return;
                    let anchoBlock = 8 * PX_PER_MM; 
                    let centerY = yTop + altura/2;

                    // Cuerpo negro del conector
                    groupElements.push(new fabric.Rect({ left: posX_centro, top: centerY, width: anchoBlock, height: altura + 6, fill: '#171717', stroke: '#000000', strokeWidth: 1, originX: 'center', originY: 'center', rx: 1, ry: 1 }));

                    let paso = altura / listaBornes.length;
                    
                    listaBornes.forEach((nombreTerminal, index) => {
                        let py = yTop + (paso / 2) + (paso * index);
                        
                        // Texto a la izquierda de la bornera (serigrafiado en el chasis)
                        let txtX = posX_centro - (anchoBlock/2) - 1.5*PX_PER_MM;
                        groupElements.push(new fabric.Text(nombreTerminal, { 
                            left: txtX, top: py, 
                            fontSize: 7, fill: '#cbd5e1', fontFamily: 'monospace', fontWeight: 'bold', 
                            originX: 'right', originY: 'center'
                        }));
                        
                        // Tornillo plateado
                        let tornX = posX_centro;
                        let tornillo = new fabric.Circle({ 
                            left: tornX, top: py, radius: 1.5 * PX_PER_MM, 
                            fill: '#94a3b8', stroke: '#475569', strokeWidth: 1, 
                            originX: 'center', originY: 'center', 
                            isConnectionNode: true, logicalRef: nombreTerminal 
                        });
                        groupElements.push(tornillo);
                        
                        // Ranura del tornillo a 45 grados
                        groupElements.push(new fabric.Line([tornX - 1.5*PX_PER_MM, py, tornX + 1.5*PX_PER_MM, py], { stroke: '#334155', strokeWidth: 1, originX: 'center', originY: 'center', angle: 45 }));
                    });
                }

                // === Banda de LEDs Lateral Izquierda ===
                let ledStripW = 6 * PX_PER_MM;
                let ledStripX = leftStart + 7 * PX_PER_MM;
                let ledStripH = 50 * PX_PER_MM;
                let ledStripY = cy + 10 * PX_PER_MM; 
                
                groupElements.push(new fabric.Rect({ left: ledStripX, top: ledStripY, width: ledStripW, height: ledStripH, fill: '#0f172a', rx: 1, ry: 1, originX: 'center', originY: 'center', stroke: '#1e293b', strokeWidth: 1 }));
                
                let numLeds = modelId.includes('16') ? 16 : 8; 
                let startLedY = ledStripY - (ledStripH/2) + 3*PX_PER_MM;
                let stepY = (ledStripH - 6*PX_PER_MM) / 7; // Dividido entre 7 espacios para 8 filas

                for(let i=0; i<numLeds; i++) {
                    let col = i < 8 ? 0 : 1; // Columna izquierda para 0-7, derecha para 8-15
                    let row = i % 8;
                    
                    let lx = ledStripX + (col === 0 ? -1.5*PX_PER_MM : 1.5*PX_PER_MM);
                    if (numLeds <= 8) lx = ledStripX; // Si es analógico (8 puntos), va centrado

                    let ly = startLedY + (row * stepY);
                    groupElements.push(new fabric.Rect({ left: lx, top: ly, width: 1.5*PX_PER_MM, height: 1*PX_PER_MM, fill: '#475569', originX: 'center', originY: 'center' }));
                }

                // === Posicionamiento de Borneras Verticales en la Derecha ===
                let blockHeight = 38 * PX_PER_MM; 
                let colX = leftStart + wPx - 6.5*PX_PER_MM; 
                
                // Módulo Top y Bottom apilados verticalmente
                dibujarBorneraVerticalSchneider(hardware.terminalsTop, colX, cy - (hPx/2) + 5*PX_PER_MM, blockHeight);
                dibujarBorneraVerticalSchneider(hardware.terminalsBottom, colX, cy + 2*PX_PER_MM, blockHeight);

                // Logo Schneider (Abajo a la izquierda)
                groupElements.push(new fabric.Text("Schneider\nElectric", { left: leftStart + 7*PX_PER_MM, top: cy + 38*PX_PER_MM, fontSize: 5, fill: '#ffffff', textAlign: 'center', originX: 'center', originY: 'center', fontFamily: FONT_FAMILY, fontWeight: 'bold' }));
            }
    }

    // ==========================================
    // AGRUPACIÓN FINAL Y ANCLAJE AL RIEL
    // ==========================================
    let plcGroup = new fabric.Group(groupElements, { 
        left: cx - (wPx/2), top: cy - (hPx/2), 
        customType: `controlador_${modelId}`, 
        customName: defaultName, 
        isComponent: true, 
        textLabelRef: textLabelRef, 
        physicalData: { w: hardware.w, d: hardware.d, type: hardware.type, pluginSlots: hardware.pluginSlots || 0 }, 
        hasControls: false 
    });
        

    canvas.add(plcGroup); fijarEnRielActivo(plcGroup)
}