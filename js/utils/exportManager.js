// Lista de propiedades personalizadas que Fabric.js debe incluir en el archivo guardado
const CUSTOM_PROPS = ['customType', 'customName', 'conjunto', 'numero', 'isComponent', 'physicalData', 'logicalName', 'isConnectionNode', 'isNodeLabel', 'logicalRef', 'orientation'];

function exportarAImagen() {
    canvas.discardActiveObject();
    
    // Forzar actualización visual de los grupos antes de procesar
    canvas.getObjects().forEach(obj => {
        if(obj.isComponent) {
            obj.set('dirty', true);
            if(obj.getObjects) obj.getObjects().forEach(subObj => subObj.set('dirty', true));
        }
    });

    // 1. GUARDAR ESTADO ACTUAL DEL ZOOM Y PANEO DEL USUARIO
    const originalVPT = [...canvas.viewportTransform];

    // 2. CRÍTICO: RESETEAR EL VIEWPORT A 1:1 ANTES DE MEDIR
    // Si no hacemos esto, las medidas toman en cuenta el zoom del usuario y cortan la foto
    canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
    canvas.renderAll();

    // 3. CALCULAR CAJA ENVOLVENTE (ENCUADRE) CON COORDENADAS ABSOLUTAS REALES
    let boundingBox = null;
    canvas.getObjects().forEach(obj => {
        // Excluimos la cruz roja del centro y la caja roja de colisiones del encuadre
        if (obj.isSystemAxis || obj === canvas.collisionRect) return;

        let rect = obj.getBoundingRect();
        
        if (!boundingBox) { 
            boundingBox = { left: rect.left, top: rect.top, width: rect.width, height: rect.height }; 
        } else {
            let currentRight = boundingBox.left + boundingBox.width;
            let currentBottom = boundingBox.top + boundingBox.height;
            let objRight = rect.left + rect.width;
            let objBottom = rect.top + rect.height;

            boundingBox.left = Math.min(boundingBox.left, rect.left);
            boundingBox.top = Math.min(boundingBox.top, rect.top);
            boundingBox.width = Math.max(currentRight, objRight) - boundingBox.left;
            boundingBox.height = Math.max(currentBottom, objBottom) - boundingBox.top;
        }
    });

    if(!boundingBox) { 
        canvas.setViewportTransform(originalVPT); // Restaurar si falla
        alert("El tablero está vacío, no hay nada que exportar."); 
        return; 
    }

    // 4. EXPORTAR CON UN MARGEN LIMPIO (PADDING DE 50 PIXELES)
    let padding = 50;
    let dataURL = canvas.toDataURL({
        format: 'png',
        multiplier: 2, // Calidad x2 para que los textos pequeños se lean perfectos
        left: boundingBox.left - padding,
        top: boundingBox.top - padding,
        width: boundingBox.width + (padding * 2),
        height: boundingBox.height + (padding * 2)
    });

    // 5. DEVOLVER EL ZOOM Y PANEO EXACTO QUE TENÍA EL USUARIO
    canvas.setViewportTransform(originalVPT);
    canvas.requestRenderAll();

    // 6. DESCARGAR LA IMAGEN
    let link = document.createElement('a');
    link.download = 'Layout_Tablero_Dasha.png';
    link.href = dataURL;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function guardarProyecto() {
    // 1. Convertir el lienzo a JSON incluyendo nuestras variables
    const json = canvas.toJSON(CUSTOM_PROPS);
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(json));
    
    // 2. Crear un enlace invisible para forzar la descarga
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", "proyecto_tablero.json");
    document.body.appendChild(dlAnchorElem);
    dlAnchorElem.click();
    document.body.removeChild(dlAnchorElem);
}

function cargarProyecto() {
    // 1. Crear un input de archivo invisible
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    // 2. Leer el archivo cuando el usuario lo seleccione
    input.onchange = e => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.readAsText(file, 'UTF-8');
        
        reader.onload = readerEvent => {
            const content = readerEvent.target.result;
            
            // 3. Limpiar y cargar el lienzo
            canvas.clear();
            canvas.loadFromJSON(content, function() {
                relinkProjectData();
                canvas.requestRenderAll();
            });
        }
    }
    input.click(); // Abrir ventana de Windows para seleccionar archivo
}

// Función interna para reconstruir las referencias rotas al cargar el JSON
function relinkProjectData() {

    // 1. AUTOLIMPIEZA: Eliminar textos (0,0) huérfanos de archivos de prueba anteriores
    let basuraImportada = canvas.getObjects().filter(o => o.type === 'text' && o.text === '(0,0)' && o.fill === '#ef4444');
    basuraImportada.forEach(b => canvas.remove(b));

    let rieles = canvas.getObjects().filter(o => o.customType === 'riel');
    let componentes = canvas.getObjects().filter(o => o.isComponent);

    componentes.forEach(comp => {
        // Restaurar la propiedad obj.riel verificando si está posicionado sobre un riel
        if (comp.customType !== 'puente' && comp.customType !== 'peine') {
            for (let r of rieles) {
                if (comp.top + comp.height/2 > r.top - 20 && comp.top + comp.height/2 < r.top + r.height + 20) { 
                    comp.riel = r; 
                    break; 
                }
            }
        }
        
        // Restaurar la referencia visual del texto (para poder editar el nombre más adelante)
        if (comp.type === 'group') {
            comp.getObjects().forEach(subObj => {
                if (subObj.type === 'text' && (subObj.text === comp.customName || subObj.text === comp.conjunto)) {
                    comp.textLabelRef = subObj;
                }
            });
        }
    });

    // Reempaquetar los rieles para asegurar que todo esté ajustado
    rieles.forEach(r => packRail(r));
}

// ==========================================
// EXPORTACIÓN DE LISTA DE MATERIALES (BOM)
// ==========================================

function exportarBOM() {
    const objetos = canvas.getObjects();
    const conteoBOM = {};

    objetos.forEach(obj => {
        // Filtramos solo los componentes, rieles y canaletas
        if (obj.isComponent || obj.customType === 'riel' || obj.customType === 'canaleta') {
            let rawType = obj.customType;
            let key = rawType;
            let descripcion = rawType.replace(/_/g, ' ').toUpperCase();

            // 1. Normalización de Borneras y Accesorios
            if (rawType.startsWith('bornera_')) {
                if (rawType.includes('2pisos_msup') || rawType.includes('2pisos_minf')) {
                    key = 'bornera_2pisos';
                    descripcion = 'BORNERA 2 PISOS';
                } else if (rawType.includes('3vias')) {
                    key = 'bornera_3vias';
                    descripcion = 'BORNERA 3 VÍAS';
                } else if (rawType.includes('2pisos_gnd')) {
                    key = 'bornera_2pisos_gnd';
                    descripcion = 'BORNERA 2 PISOS GND';
                } else if (rawType.includes('tope_')) {
                    key = 'bornera_tope';
                    descripcion = 'TOPE FIJADOR DE BORNERA';
                } else if (rawType.includes('tapa')) {
                    key = 'bornera_tapa';
                    descripcion = 'TAPA SEPARADORA';
                }
            } 
            // 2. Normalización de Elementos Invertidos (Relés)
            else if (rawType.endsWith('_inv')) {
                // Le quitamos el "_inv" a la llave (ej. rele_2c_top_inv -> rele_2c_top)
                key = rawType.replace('_inv', '');
                descripcion = key.replace(/_/g, ' ').toUpperCase();
            }
            // 3. Normalización de Supresores
            else if (rawType.startsWith('supresor')) {
                key = 'supresor';
                descripcion = 'SUPRESOR DE PICOS';
            }
            // 4. Rieles y Canaletas (Cálculo de longitud física)
            else if (rawType === 'riel' || rawType === 'canaleta') {
                // Recordar que PX_PER_MM es global desde config.js
                let longitudMm = Math.round((obj.orientation === 'horizontal' ? obj.width : obj.height) / PX_PER_MM);
                key = `${rawType}_${longitudMm}mm`;
                descripcion = `${rawType.toUpperCase()} L=${longitudMm}mm`;
            }

            // Sumatoria en el diccionario
            if (!conteoBOM[key]) {
                conteoBOM[key] = { descripcion: descripcion, cantidad: 0 };
            }
            conteoBOM[key].cantidad += 1;
        }
    });

    if (Object.keys(conteoBOM).length === 0) {
        alert("El tablero está vacío. No hay componentes para exportar.");
        return;
    }

    // Construcción del archivo CSV (Agregamos \uFEFF para que Excel reconozca tildes)
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "Ítem,Descripción,Cantidad\n"; 

    let index = 1;
    for (const key in conteoBOM) {
        let row = `${index},"${conteoBOM[key].descripcion}",${conteoBOM[key].cantidad}`;
        csvContent += row + "\n";
        index++;
    }

    // Descarga automática
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "BOM_Materiales_Tablero.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==========================================
// EXPORTACIÓN UNIFICADA DE DEKAFIX E IMES (PREVIENE BLOQUEO DE DESCARGA)
// ==========================================

function exportarDekafix() {
    let rieles = canvas.getObjects().filter(o => o.customType === 'riel' && o.orientation === 'horizontal');
    rieles.sort((a, b) => a.top - b.top);

    let dekafixVertical = [];
    let imeTags = [];

    // 1. RECOLECTAR LISTA IME (Tags de componentes)
    let todosComponentes = canvas.getObjects().filter(o => o.isComponent);
    todosComponentes.forEach(obj => {
        if (obj.customName && !obj.customName.includes('?') && !obj.customType.includes('bornera')) {
            let tipoDesc = obj.customType.replace(/_/g, ' ').toUpperCase();
            imeTags.push({ tag: obj.customName, tipo: tipoDesc });
        }
    });

    // 2. RECOLECTAR BORNERAS, SEPARAR POR NIVELES Y APLICAR LÓGICA
    rieles.forEach(riel => {
        let componentesRiel = canvas.getObjects().filter(o => o.isComponent && o.riel === riel);
        componentesRiel.sort((a, b) => a.left - b.left); // Orden físico de izquierda a derecha

        let conjuntoActual = null;
        let itemsConjunto = [];

        function procesarConjunto() {
            if (conjuntoActual && conjuntoActual !== "X?" && itemsConjunto.length > 0) {
                let piso1 = [];
                let piso2 = [];
                let es3Vias = false;

                itemsConjunto.forEach(b => {
                    let num = (b.numero === 'PE') ? 'GND' : b.numero;
                    if (!num || num === '?') return;

                    // CASO A: Borneras de 3 pisos (3 vías)
                    if (b.customType.includes('3vias')) {
                        es3Vias = true;
                        piso1.push(num);
                    } 
                    // CASO B: Borneras de 2 pisos (M.Sup / M.Inf / GND)
                    else if (b.customType.includes('2pisos')) {
                        if (num === 'GND') {
                            piso1.push('GND');
                            piso2.push('GND');
                        } else {
                            let baseNum = parseInt(num);
                            
                            // LA MAGIA DE LA DECENA INTELIGENTE APLICADA AL CSV
                            let offset = b.offsetPiso2 || 20; 
                            
                            if (!isNaN(baseNum)) {
                                piso1.push(baseNum.toString());
                                piso2.push((baseNum + offset).toString()); // Piso 2 con cálculo dinámico
                            }
                        }
                    } 
                    // CASO C: Borneras normales de 1 solo piso
                    else {
                        piso1.push(num);
                    }
                });

                // REGLA 1: El Tope (Nombre del conjunto) se imprime UNA SOLA VEZ
                dekafixVertical.push(conjuntoActual);

                // REGLA 2 y 3: Las de 3 pisos imprimen 1 juego, las demás imprimen 2 juegos
                let repeticiones = es3Vias ? 1 : 2;

                for (let i = 0; i < repeticiones; i++) {
                    piso1.forEach(lbl => dekafixVertical.push(lbl));
                    piso2.forEach(lbl => dekafixVertical.push(lbl));
                }
            }
            conjuntoActual = null;
            itemsConjunto = [];
        }

        componentesRiel.forEach(comp => {
            if (comp.customType === 'bornera_tope_inicio') {
                procesarConjunto();
                conjuntoActual = comp.conjunto;
            } else if (comp.customType === 'bornera_tope_final') {
                procesarConjunto(); 
            } else if (comp.customType && comp.customType.startsWith('bornera_') && comp.customType !== 'bornera_tapa') {
                if (conjuntoActual) {
                    itemsConjunto.push(comp); 
                }
            }
        });

        procesarConjunto(); 
    });

    // ==========================================
    // 3. GENERAR ARCHIVO CSV UNIFICADO (SIDE-BY-SIDE)
    // ==========================================
    if (dekafixVertical.length === 0 && imeTags.length === 0) {
        alert("No hay borneras ni componentes válidos configurados para exportar.");
        return;
    }

    imeTags.sort((a, b) => a.tag.localeCompare(b.tag));

    let maxRows = Math.max(dekafixVertical.length, imeTags.length);
    let csvUnificado = "data:text/csv;charset=utf-8,\uFEFF"; 
    
    csvUnificado += "Etiquetas Dekafix,,Componente (IME),Tipo de Equipo\n";

    for (let i = 0; i < maxRows; i++) {
        let dekafixCell = dekafixVertical[i] !== undefined ? `"${dekafixVertical[i]}"` : "";
        let imeTagCell = imeTags[i] !== undefined ? `"${imeTags[i].tag}"` : "";
        let imeTipoCell = imeTags[i] !== undefined ? `"${imeTags[i].tipo}"` : "";

        csvUnificado += `${dekafixCell},,${imeTagCell},${imeTipoCell}\n`;
    }

    const linkDescarga = document.createElement("a");
    linkDescarga.setAttribute("href", encodeURI(csvUnificado));
    linkDescarga.setAttribute("download", "Reporte_General_Tablero.csv");
    document.body.appendChild(linkDescarga);
    linkDescarga.click();
    document.body.removeChild(linkDescarga);
}