const PX_PER_MM = 5; 
const COLOR_BEIGE = '#DCDAD2'; 
const COLOR_BEIGE_DARK = '#C7C5BB';
const COLOR_GREEN_GND = '#34D399';
const FONT_FAMILY = '"Arial Rounded MT Bold", "Arial Rounded MT", sans-serif';

// Estado global compartido de la aplicación
const AppState = {
    currentMode: 'select',
    currentToolParams: null,
    isDrawing: false,
    tempDrawingObj: null,
    drawStartX: 0,
    drawStartY: 0
};