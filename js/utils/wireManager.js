// ==========================================
// MOTOR LÓGICO DE CABLEADO (P2P) Y DISEÑO GUIADO
// ==========================================

const WireManager = {
    connections: [],       // Base de datos principal de cables
    pendingDevices: {},    // Equipos virtuales mencionados pero no dibujados

    // Verifica si un equipo existe físicamente en el lienzo (Fabric.js)
    findPhysicalDevice(deviceName) {
        if (!deviceName || deviceName.includes('?')) return null;
        let found = null;
        canvas.getObjects().forEach(obj => {
            if (obj.isComponent && (obj.customName === deviceName || obj.conjunto === deviceName)) {
                found = obj;
            }
        });
        return found;
    },

    // ==========================================
    // 1. NUEVO BUSCADOR EXACTO (Equipos vs Tajadas de Borneras)
    // ==========================================
    findExactTerminalBlock(deviceName, terminalName) {
        if (!deviceName) return null;
        
        // Si es una familia de borneras (Ej. X12, X20)
        if (deviceName.startsWith('X')) {
            let borneras = canvas.getObjects().filter(o => o.isComponent && o.conjunto === deviceName);
            for (let b of borneras) {
                if (b.type === 'group') {
                    // Busca si ESTA tajada específica tiene el texto visible del borne (Ej. "21" o "1")
                    let tieneElBorne = b.getObjects().some(o => o.type === 'text' && o.text === terminalName);
                    if (tieneElBorne) return b;
                }
            }
            return null; // No encontró la tajada
        } 
        // Si es un equipo agrupado normal (KA12, Q1, etc.)
        else {
            return canvas.getObjects().find(o => o.isComponent && o.customName === deviceName);
        }
    },

    // ==========================================
    // 2. BUSCADOR GEOMÉTRICO OPTIMIZADO
    // ==========================================
    getTerminalAbsolutePosition(groupObj, terminalName) {
        if (!groupObj || groupObj.type !== 'group') return null;
        let objects = groupObj.getObjects();
        let node = null;

        // A. Caso Borneras: Mapeo de nombre visual (Ej. "21") al nodo lógico interno (Ej. ".1_IN")
        let textLabel = objects.find(o => o.isNodeLabel && o.text === terminalName);
        if (textLabel) {
            let ref = textLabel.logicalRef || textLabel.logicalName;
            node = objects.find(o => o.isConnectionNode && (o.logicalRef === ref || o.logicalName === ref));
        }

        // B. Caso PLCs: Búsqueda directa por nodo lógico
        if (!node) {
            node = objects.find(o => o.isConnectionNode && (o.logicalRef === terminalName || o.logicalName === terminalName));
        }

        // C. FALLBACK INTELIGENTE (Relés, Fuentes, Llaves)
        if (!node) {
            let textMatch = objects.find(o => o.type === 'text' && o.text === terminalName);
            if (textMatch) {
                let circles = objects.filter(o => o.type === 'circle');
                let closestCircle = null;
                let minDist = Infinity;
                
                circles.forEach(c => {
                    let dist = Math.hypot(c.left - textMatch.left, c.top - textMatch.top);
                    if (dist < minDist) { minDist = dist; closestCircle = c; }
                });
                
                if (closestCircle && minDist < 40) { node = closestCircle; }
            }
        }

        if (!node) return null;

        let matrix = groupObj.calcTransformMatrix();
        let point = new fabric.Point(node.left, node.top);
        let absolutePoint = fabric.util.transformPoint(point, matrix);
        
        return { x: absolutePoint.x, y: absolutePoint.y };
    },

    // ==========================================
    // 3. RENDERIZADO VISUAL
    // ==========================================
    renderWiresOnCanvas() {
        let cablesViejos = canvas.getObjects().filter(o => o.isVisualWire);
        cablesViejos.forEach(c => canvas.remove(c));

        this.connections.forEach(wire => {
            // CRÍTICO: Usamos el buscador exacto para aislar la tajada correcta de la bornera
            let origObj = this.findExactTerminalBlock(wire.origEq, wire.origTer);
            let destObj = this.findExactTerminalBlock(wire.destEq, wire.destTer);

            if (origObj && destObj) {
                let origPos = this.getTerminalAbsolutePosition(origObj, wire.origTer);
                let destPos = this.getTerminalAbsolutePosition(destObj, wire.destTer);

                if (origPos && destPos) {
                    let strokeW = Math.max(1.5, parseFloat(wire.gauge) * PX_PER_MM * 0.4);

                    // ==========================================
                    // 1. CÁLCULO ORTOGONAL (Manhattan a 90 grados)
                    // ==========================================
                    let distY = destPos.y - origPos.y;
                    
                    // Definimos a qué altura Y el cable hará el quiebre horizontal
                    let midY = origPos.y + (distY / 2);

                    // Si están en el mismo riel (misma altura), forzamos el cable hacia la canaleta inferior
                    if (Math.abs(distY) < 50) {
                        midY = Math.max(origPos.y, destPos.y) + 65; 
                    }

                    // 2. CREACIÓN DE LA RUTA SVG (Líneas rectas con esquinas)
                    let pathData = `M ${origPos.x} ${origPos.y} 
                                    L ${origPos.x} ${midY} 
                                    L ${destPos.x} ${midY} 
                                    L ${destPos.x} ${destPos.y}`;

                    // Sombra oscura (Usamos strokeLineJoin para suavizar las esquinas 90°)
                    let shadow = new fabric.Path(pathData, {
                        fill: '', stroke: '#0f172a', strokeWidth: strokeW + 2.5,
                        selectable: false, evented: false, isVisualWire: true, opacity: 0.25,
                        strokeLineCap: 'round', strokeLineJoin: 'round'
                    });

                    // El cable real a color
                    let wirePath = new fabric.Path(pathData, {
                        fill: '', stroke: wire.color, strokeWidth: strokeW,
                        selectable: false, evented: false, isVisualWire: true, opacity: 0.95,
                        strokeLineCap: 'round', strokeLineJoin: 'round'
                    });
                    
                    canvas.add(shadow, wirePath);
                }
            }
        });
        
        // ==========================================
        // ORDEN DE CAPAS CORREGIDO (Z-INDEX)
        // ==========================================
        let rieles = canvas.getObjects().filter(o => o.customType === 'riel');
        let canaletas = canvas.getObjects().filter(o => o.customType === 'canaleta');
        let equipos = canvas.getObjects().filter(o => o.isComponent);
        let cablesVisuales = canvas.getObjects().filter(o => o.isVisualWire);

        let tapasPuestas = typeof window.mostrarTapasCanaletas === 'undefined' ? true : window.mostrarTapasCanaletas;

        // 1. Rieles siempre al fondo
        rieles.forEach(r => r.sendToBack()); 

        if (tapasPuestas) {
            // TAPAS PUESTAS: Equipos abajo -> Cables sobre los equipos -> Tapa cubre TODO
            equipos.forEach(e => e.bringToFront());
            cablesVisuales.forEach(c => c.bringToFront());
            canaletas.forEach(c => c.bringToFront());
        } else {
            // TAPAS OCULTAS: Canaleta al fondo -> Equipos encima -> Cables sobre TODO
            canaletas.forEach(c => c.bringToFront());
            equipos.forEach(e => e.bringToFront());
            cablesVisuales.forEach(c => c.bringToFront());
        }

        canvas.requestRenderAll();
    },

    // Calcula cuántos cables ya están conectados a un tornillo específico
    getTerminalUsage(deviceName, terminalName) {
        let count = 0;
        this.connections.forEach(wire => {
            if (wire.origEq === deviceName && wire.origTer === terminalName) count++;
            if (wire.destEq === deviceName && wire.destTer === terminalName) count++;
        });
        return count;
    },

    // FUNCIÓN PRINCIPAL: Agrega una conexión validando reglas eléctricas
    addConnection(origEq, origTer, destEq, destTer, color, gauge) {
        // 1. Validaciones básicas
        if (!origEq || !origTer || !destEq || !destTer) {
            alert("Error: Debes completar Origen y Destino.");
            return false;
        }
        if (origEq === destEq && origTer === destTer) {
            alert("Error: No puedes hacer un cortocircuito en el mismo tornillo.");
            return false;
        }

        // 2. Validación de Capacidad de Terminales (Máx 2 por tornillo)
        let origUsage = this.getTerminalUsage(origEq, origTer);
        let destUsage = this.getTerminalUsage(destEq, destTer);

        if (origUsage >= 2) {
            alert(`Bloqueo: El borne [${origTer}] del equipo [${origEq}] ya tiene 2 cables (Límite físico alcanzado).`);
            return false;
        }
        if (destUsage >= 2) {
            alert(`Bloqueo: El borne [${destTer}] del equipo [${destEq}] ya tiene 2 cables (Límite físico alcanzado).`);
            return false;
        }

        // 3. Crear el Objeto Lógico (Cable)
        const newWire = {
            id: 'W_' + Date.now().toString(36),
            origEq, origTer, 
            destEq, destTer, 
            color, gauge,
            isDoubleOrig: (origUsage === 1), // Si ya tenía 1, este cable lo convierte en Doble
            isDoubleDest: (destUsage === 1)
        };

        this.connections.push(newWire);

        // 4. Gestión de Equipos Virtuales (Pendientes)
        this.processPendingDevice(origEq);
        this.processPendingDevice(destEq);

        this.renderTable();
        this.renderWiresOnCanvas(); // <--- NUEVO
        return true;
    },

    // Revisa si el equipo existe. Si no existe, lo manda a la lista de pendientes.
    processPendingDevice(deviceName) {
        let phys = this.findPhysicalDevice(deviceName);
        if (!phys) {
            this.pendingDevices[deviceName] = { status: 'virtual', addedAt: Date.now() };
        } else {
            delete this.pendingDevices[deviceName]; // Si existe, lo borramos de pendientes
        }
        this.updatePendingBadge();
    },

    // ==========================================
    // CONTROLADOR DE LA INTERFAZ (UI)
    // ==========================================

    uiAddConnection() {
        let oEq = document.getElementById('wire-orig-eq').value.toUpperCase().trim();
        let oTer = document.getElementById('wire-orig-ter').value.toUpperCase().trim();
        let dEq = document.getElementById('wire-dest-eq').value.toUpperCase().trim();
        let dTer = document.getElementById('wire-dest-ter').value.toUpperCase().trim();
        let color = document.getElementById('wire-color').value;
        let gauge = document.getElementById('wire-gauge').value;

        let success = this.addConnection(oEq, oTer, dEq, dTer, color, gauge);
        
        if (success) {
            // Limpiar solo los bornes para agilizar la escritura consecutiva
            document.getElementById('wire-orig-ter').value = '';
            document.getElementById('wire-dest-ter').value = '';
            document.getElementById('wire-dest-ter').focus();
        }
    },

    deleteConnection(wireId) {
        this.connections = this.connections.filter(w => w.id !== wireId);
        
        // Al borrar un cable, reevaluar pendientes (por si un equipo virtual ya no tiene cables)
        this.cleanOrphanPendingDevices();
        this.renderTable();
        this.renderWiresOnCanvas(); // <--- NUEVO
    },

    cleanOrphanPendingDevices() {
        // Solo mantenemos en pendientes a los equipos que aún figuran en la matriz de cables
        let activeVirtuals = new Set();
        this.connections.forEach(w => { activeVirtuals.add(w.origEq); activeVirtuals.add(w.destEq); });
        
        for (let key in this.pendingDevices) {
            if (!activeVirtuals.has(key)) delete this.pendingDevices[key];
        }
        this.updatePendingBadge();
    },

    updatePendingBadge() {
        let count = Object.keys(this.pendingDevices).length;
        let badge = document.getElementById('badge-pending');
        let badgeTab = document.getElementById('badge-pending-tab');
        
        if (badge) {
            badge.innerText = count;
            badge.style.display = count > 0 ? 'inline-block' : 'none';
        }
        if (badgeTab) {
            badgeTab.innerText = count;
            badgeTab.style.display = count > 0 ? 'inline-block' : 'none';
        }
    },

    renderTable() {
        let tbody = document.getElementById('wire-table-body');
        if (!tbody) return;
        tbody.innerHTML = '';

        this.connections.forEach((wire, index) => {
            let tr = document.createElement('tr');
            tr.className = "hover:bg-blue-50 dark:hover:bg-slate-800/80 transition-colors";

            // Si es terminal doble, marcamos visualmente
            let origDoubleHtml = wire.isDoubleOrig ? `<span class="bg-yellow-100 text-yellow-800 border border-yellow-300 text-[9px] px-1 ml-1 rounded">DOBLE</span>` : '';
            let destDoubleHtml = wire.isDoubleDest ? `<span class="bg-yellow-100 text-yellow-800 border border-yellow-300 text-[9px] px-1 ml-1 rounded">DOBLE</span>` : '';

            // Icono del cable con su color real
            let wireIcon = `<div class="flex flex-col items-center justify-center">
                                <div class="w-16 h-1.5 rounded-full shadow-sm" style="background-color: ${wire.color};"></div>
                                <span class="text-[9px] text-gray-500 mt-0.5 font-mono">${wire.gauge} mm²</span>
                            </div>`;

            tr.innerHTML = `
                <td class="p-2 border-b dark:border-slate-700 text-center text-gray-400 font-mono">${index + 1}</td>
                <td class="p-2 border-b dark:border-slate-700 font-bold ${this.pendingDevices[wire.origEq] ? 'text-red-500' : 'text-slate-800 dark:text-slate-200'}">${wire.origEq}</td>
                <td class="p-2 border-b dark:border-slate-700 font-mono">${wire.origTer} ${origDoubleHtml}</td>
                <td class="p-2 border-b dark:border-slate-700">${wireIcon}</td>
                <td class="p-2 border-b dark:border-slate-700 font-mono">${wire.destTer} ${destDoubleHtml}</td>
                <td class="p-2 border-b dark:border-slate-700 font-bold ${this.pendingDevices[wire.destEq] ? 'text-red-500' : 'text-slate-800 dark:text-slate-200'}">${wire.destEq}</td>
                <td class="p-2 border-b dark:border-slate-700 text-center">
                    <button onclick="WireManager.deleteConnection('${wire.id}')" class="text-gray-400 hover:text-red-500 transition-colors" title="Eliminar Cable">
                        <i data-lucide="trash" class="w-4 h-4 mx-auto"></i>
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        if (typeof lucide !== 'undefined') lucide.createIcons();
    },

    // ==========================================
    // EXPORTACIÓN DE GUÍA P2P (FORMATO INDUSTRIAL)
    // ==========================================
    
    exportarGuiaP2P() {
        if (this.connections.length === 0) {
            alert("No hay cables registrados para exportar.");
            return;
        }

        let gruposBorneras = {};
        let componentesMixtos = [];

        // 1. Clasificar y agrupar (Borneras vs Componentes)
        this.connections.forEach((wire, index) => {
            let eq = wire.origEq;
            let cableObj = { ...wire, numCable: index + 1 };
            
            // Si empieza con "X", asumimos que es una bornera
            if (eq.startsWith('X')) {
                if (!gruposBorneras[eq]) gruposBorneras[eq] = [];
                gruposBorneras[eq].push(cableObj);
            } else {
                componentesMixtos.push(cableObj);
            }
        });

        // 2. Construir el archivo CSV (\uFEFF fuerza a Excel a leer tildes y formato UTF-8)
        let csvContent = "data:text/csv;charset=utf-8,\uFEFF"; 
        csvContent += "Guía de Cableado (P2P) - Layout Dasha\n\n";

        // Diccionario para traducir los colores Hex a Texto legible
        const colorMap = {
            '#ef4444': 'ROJO',
            '#3b82f6': 'AZUL',
            '#22c55e': 'VERDE/AMARILLO',
            '#000000': 'NEGRO'
        };

        // Función interna para formatear cada fila
        const procesarFila = (w) => {
            // El motor inteligente verifica si ACTUALMENTE el borne tiene 2 cables
            let usoOrig = this.getTerminalUsage(w.origEq, w.origTer);
            let usoDest = this.getTerminalUsage(w.destEq, w.destTer);
            
            let strOrig = `${w.origEq}: ${w.origTer}${usoOrig > 1 ? ' (D)' : ''}`;
            let strDest = `${w.destEq}: ${w.destTer}${usoDest > 1 ? ' (D)' : ''}`;
            
            let colorName = colorMap[w.color] || w.color;
            let infoCable = `${colorName} / ${w.gauge}mm²`;

            return `"${w.numCable}","${strOrig}","${strDest}","${infoCable}"\n`;
        };

        // 3. Imprimir Tablas de Borneras (Ordenadas alfabéticamente)
        let nombresBorneras = Object.keys(gruposBorneras).sort();
        nombresBorneras.forEach(eq => {
            csvContent += `BORNERA ${eq}\n`;
            csvContent += "N° Cable,Desde (INICIO),Hasta (FIN),Color / Tipo\n";
            
            // Ordenar por número de borne internamente
            gruposBorneras[eq].sort((a, b) => a.origTer.localeCompare(b.origTer, undefined, {numeric: true}));
            gruposBorneras[eq].forEach(w => csvContent += procesarFila(w));
            csvContent += "\n"; // Fila vacía de separación
        });

        // 4. Imprimir Tabla General de Componentes (Al final de la hoja)
        if (componentesMixtos.length > 0) {
            csvContent += `COMPONENTES\n`;
            csvContent += "N° Cable,Desde (INICIO),Hasta (FIN),Color / Tipo\n";
            
            // Ordenar por Equipo y luego por Borne
            componentesMixtos.sort((a, b) => {
                let eqComp = a.origEq.localeCompare(b.origEq);
                if (eqComp !== 0) return eqComp;
                return a.origTer.localeCompare(b.origTer, undefined, {numeric: true});
            });
            
            componentesMixtos.forEach(w => csvContent += procesarFila(w));
        }

        // 5. Forzar la Descarga
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "Guia_Cableado_P2P.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
};

// Enganchar el redibujado de la tabla al borrar componentes en el lienzo (para actualizar el status de Pendientes)
if (typeof canvas !== 'undefined') {
    canvas.on('object:removed', function(e) {
        if (e.target && e.target.isComponent) {
            WireManager.processPendingDevice(e.target.customName || e.target.conjunto);
            WireManager.renderTable();
        }
    });
}

window.WireManager = WireManager