function packRail(riel) {
    if (!riel || riel.orientation !== 'horizontal') return;
    
    let componentes = canvas.getObjects().filter(o => o.isComponent && o.riel === riel);
    componentes.sort((a, b) => a.left - b.left);
    
    let centerY = riel.top + (riel.height / 2);
    
    let startX = null;
    let isPacking = false;
    let conjuntoActual = ""; 
    let bornerasDelConjunto = [];

    componentes.forEach(c => c.parentPLC = null);
    let currentBasePLC = null;
    let expectedPLCExpansionX = null;

    // MAGIA: Función interna que calcula la decena correcta al cerrar un grupo
    function procesarBloqueBorneras() {
        if (bornerasDelConjunto.length > 0) {
            let operativas = bornerasDelConjunto.filter(b => !b.customType.includes('gnd'));
            let total = operativas.length;
            // Busca la decena superior (Ej: 25 -> 30, 39 -> 40)
            let offset = total > 0 ? Math.ceil(total / 10) * 10 : 20;
            if (offset === 0) offset = 10; 

            let cont = 1;
            bornerasDelConjunto.forEach(comp => {
                comp.conjunto = conjuntoActual;
                comp.offsetPiso2 = offset; // Guardamos la variable mágica en el objeto
                if (comp.customType.includes('gnd')) {
                    comp.numero = "GND";
                } else {
                    comp.numero = `${cont}`;
                    cont++;
                }
                if (typeof actualizarEtiquetasVisuales === 'function') actualizarEtiquetasVisuales(comp);
            });
        }
    }

    componentes.forEach(comp => {
        if (comp.customType === 'puente' || comp.customType === 'peine') return;

        comp.set({ top: centerY - (comp.height / 2) }); 
        let isBornera = comp.customType.includes('bornera');

        if (comp.customType === 'bornera_tope_inicio') {
            if (isPacking) procesarBloqueBorneras(); // Cierra el bloque anterior
            isPacking = true;
            startX = comp.left + comp.width; 
            conjuntoActual = (comp.conjunto && comp.conjunto !== "X?") ? comp.conjunto : "X?";
            bornerasDelConjunto = []; 
            comp.setCoords(); 
            if (typeof actualizarEtiquetasVisuales === 'function') actualizarEtiquetasVisuales(comp);
        } 
        else if (isBornera && isPacking) {
            comp.set({ left: startX }); 
            
            if (comp.customType === 'bornera_tope_final') {
                procesarBloqueBorneras(); // Procesa la matemática de todo el tren
                isPacking = false; 
                bornerasDelConjunto = [];
            } else if (comp.customType !== 'bornera_tapa') {
                bornerasDelConjunto.push(comp); // Acumula para procesar al final
            }
            
            startX += comp.width; 
            comp.setCoords(); 
        } 
        else {
            if (isPacking) { procesarBloqueBorneras(); isPacking = false; bornerasDelConjunto = []; }

            let hwType = comp.physicalData ? comp.physicalData.type : null;
            if (hwType === 'base') {
                currentBasePLC = comp;
                expectedPLCExpansionX = comp.left + comp.width;
            } else if (hwType === 'expansion' && currentBasePLC) {
                if (Math.abs(comp.left - expectedPLCExpansionX) < 30) {
                    comp.set({ left: expectedPLCExpansionX }); 
                    comp.parentPLC = currentBasePLC; 
                    expectedPLCExpansionX = comp.left + comp.width; 
                } else { currentBasePLC = null; }
            } else { currentBasePLC = null; }

            comp.setCoords();
            if (isBornera && typeof actualizarEtiquetasVisuales === 'function') actualizarEtiquetasVisuales(comp);
        }
    });
    
    if (isPacking) procesarBloqueBorneras(); // Cierre de seguridad final

    let peines = []; let puentes = []; let rieles = [];
    canvas.getObjects().forEach(o => {
        if (o.customType === 'peine') peines.push(o);
        else if (o.customType === 'puente') puentes.push(o);
        else if (o.customType === 'riel' || o.customType === 'canaleta') rieles.push(o);
    });

    peines.forEach(p => p.sendToBack()); 
    rieles.forEach(r => r.sendToBack()); 
    puentes.forEach(p => p.bringToFront());
    
    canvas.renderAll(); 
    if (typeof updateProps === 'function') updateProps(); 
}

function actualizarEtiquetasVisuales(obj) {
    if (obj.customType === 'bornera_tope_inicio' && obj.textLabelRef) {
        obj.textLabelRef.set({ text: obj.conjunto }); obj.textLabelRef.set('dirty', true); obj.addWithUpdate(); return;
    }
    if (obj.customType && (obj.customType.startsWith('rele') || obj.customType.startsWith('switch') || obj.customType.startsWith('supresor') || obj.customType.startsWith('breaker') || obj.customType.startsWith('converter') || obj.customType.startsWith('power'))) return;

    let items = obj.getObjects(); let baseNum = parseInt(obj.numero); let isNum = !isNaN(baseNum);

    if(items) {
        let coordesMacho = []; 
        let offset = obj.offsetPiso2 || 20; // <--- APLICA LA DECENA INTELIGENTE

        items.forEach(item => {
            if (item.isNodeLabel) {
                let newText = ""; let isM = false;

                if (obj.customType.includes('2pisos')) {
                    if (obj.customType.includes('gnd')) { newText = "GND"; } 
                    else {
                        if (item.logicalRef === '.2_IN')  { newText = isNum ? `${baseNum}` : ``; }
                        if (item.logicalRef === '.1_IN')  { newText = isNum ? `${baseNum + offset}` : ``; } // <-- APLICADO
                        if (item.logicalRef === '.1_OUT') { newText = isNum ? `${baseNum + offset}M` : ``; isM = true; } // <-- APLICADO
                        if (item.logicalRef === '.2_OUT') { newText = isNum ? `${baseNum}M` : ``; isM = true; }
                    }
                } else if (obj.customType.includes('3vias')) {
                    if (item.logicalRef === '.1') { newText = isNum ? `${baseNum}.1` : ``; }
                    if (item.logicalRef === '.2') { newText = isNum ? `${baseNum}.2` : ``; }
                    if (item.logicalRef === '.3') { newText = isNum ? `${baseNum}.3` : ``; }
                }
                
                item.set('text', newText);
                if (isM) { item.set('fill', '#000000'); item.set('fontWeight', '900'); coordesMacho.push(item.top); } 
                else { item.set('fill', '#475569'); item.set('fontWeight', 'bold'); }
                item.set('dirty', true); 
            }
        });

        items.forEach(item => {
            if (item.type === 'circle' && item.stroke === '#64748b') {
                if (coordesMacho.includes(item.top)) { item.set('fill', '#94a3b8'); } 
                else { item.set('fill', '#f8fafc'); }
                item.set('dirty', true);
            }
        });
        obj.addWithUpdate();
    }
}


// ==========================================
// ETIQUETADO AUTOMÁTICO DE RIELES (-RH)
// ==========================================
function actualizarEtiquetasRieles() {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    rieles.sort((a, b) => a.top - b.top);
    
    // BUSCADOR AGRESIVO: Destruye cualquier texto que empiece con "-RH" para evitar duplicados (Fantasmas del Historial)
    let etiquetasViejas = canvas.getObjects().filter(o => o.isRailLabel || (o.type === 'text' && o.text && o.text.startsWith('-RH')));
    etiquetasViejas.forEach(lbl => canvas.remove(lbl));

    rieles.forEach((riel, index) => {
        let labelText = `-RH${index + 1}`;
        
        let text = new fabric.Text(labelText, {
            left: riel.left - 40,
            top: riel.top + (riel.height / 2),
            fontSize: 16,
            fill: '#2563eb', 
            fontFamily: FONT_FAMILY,
            fontWeight: '900',
            selectable: false, 
            evented: false,
            originX: 'center',
            originY: 'center',
            isRailLabel: true,
            excludeFromExport: true // Evita que se guarde en los JSON
        });
        
        riel.labelRef = text; 
        canvas.add(text);
        text.sendToBack(); 
    });
    
    canvas.requestRenderAll();
}

// ==========================================
// GESTIÓN DEL RIEL ACTIVO (INSERCIÓN INTELIGENTE)
// ==========================================
window.activeRail = null;

function setRielActivo(riel) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel');
    
    // Restaurar el color gris normal a todos los rieles
    rieles.forEach(r => {
        r.set('stroke', '#475569'); 
        r.set('strokeWidth', 2);
    });
    
    // Resaltar en azul brillante el riel seleccionado
    if (riel) {
        riel.set('stroke', '#3b82f6'); // Color Azul (blue-500 de Tailwind)
        riel.set('strokeWidth', 3);
        window.activeRail = riel;
    } else {
        window.activeRail = null;
    }
    canvas.requestRenderAll();
}

function fijarEnRielActivo(group) {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    if (rieles.length === 0) return;

    let rielDestino = window.activeRail;
    // Si no hay riel activo, o se borró el que estaba, seleccionamos el primero por defecto
    if (!rielDestino || rieles.indexOf(rielDestino) === -1) {
        rieles.sort((a, b) => a.top - b.top);
        rielDestino = rieles[0];
        setRielActivo(rielDestino); 
    }

    group.riel = rielDestino;

    // Buscar el extremo derecho de los componentes que YA están en este riel
    let componentesEnRiel = canvas.getObjects().filter(o => o.isComponent && o.riel === rielDestino && o !== group);
    let startX = rielDestino.left + (5 * PX_PER_MM); // Margen inicial de 25px
    
    if (componentesEnRiel.length > 0) {
        let maxRight = startX;
        componentesEnRiel.forEach(c => {
            let rightEdge = c.left + (c.width * (c.scaleX || 1));
            if (rightEdge > maxRight) maxRight = rightEdge;
        });
        startX = maxRight; // El nuevo equipo iniciará exactamente donde termina el último
    }

    // Trasladar el equipo a la posición libre calculada
    group.set({
        left: startX,
        top: rielDestino.top + (rielDestino.height / 2) - (group.height / 2)
    });
    group.setCoords();
    
    // Reordenar el tren y limpiar
    if (typeof packRail === 'function') packRail(rielDestino);
    
    canvas.setActiveObject(group);
    if (typeof setMode === 'function') setMode('select', document.getElementById('btn-select'));
    if (typeof saveHistory === 'function') saveHistory();
}