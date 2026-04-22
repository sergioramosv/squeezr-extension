# Instalar Squeezr Extension en Cursor

## Método Rápido (Recomendado)

### 1. Tener Squeezr corriendo

Primero, asegúrate de tener Squeezr activo:

```bash
cd C:\Users\Ramos\Documents\Squeezr
npm start
```

Debería verse algo como:

```
[04:20:15] Squeezr v1.24.0 - Claude Context Compressor
[04:20:15] Running on: http://localhost:8080
[04:20:15] Set env: ANTHROPIC_BASE_URL=http://localhost:8080
```

### 2. Construir el VSIX

En otra terminal:

```bash
cd C:\Users\Ramos\Documents\squeezr-cursor-extension
npm run build
npm run vsce:package
```

O si prefieres hacerlo manual con vsce:

```bash
npm install -g @vscode/vsce
vsce package
```

Esto crea un archivo `.vsix` en la carpeta.

### 3. Instalar en Cursor

En Cursor, ve a:

- **Extensions** (Ctrl+Shift+X)
- Click en **...** (arriba a la derecha)
- Selecciona **Install from VSIX...**
- Elige el archivo `.vsix` generado

O desde terminal:

```bash
cursor --install-extension C:\Users\Ramos\Documents\squeezr-cursor-extension\squeezr-dashboard-1.0.0.vsix
```

### 4. ¡Listo!

- Abre un archivo en Cursor
- Busca el icono ⚡ **Squeezr** arriba a la derecha del editor (en la barra de title)
- Click para abrir el dashboard
- ¡Verás stats en tiempo real!

## Configuración (Opcional)

En Cursor, abre **Settings** (Ctrl+,) y busca `squeezr`:

- **squeezr.port** — Puerto donde corre Squeezr (por defecto: 8080)
- **squeezr.autoRefreshInterval** — Intervalo de actualización en segundos (por defecto: 5)

## Troubleshooting

### "Cannot connect to Squeezr"
- Verifica que Squeezr está corriendo en puerto 8080
- Cambia el puerto en settings si es necesario
- Recarga la extensión

### El icono no aparece
- Abre un archivo de código primero (no un archivo vacío)
- Recarga Cursor (Ctrl+R o Command+R)

### Build falla
- Asegúrate de tener Node 18+ instalado: `node --version`
- Limpia node_modules: `rm -r node_modules && npm install`
- Intenta build de nuevo

## Desarrollo

Si quieres modificar la extensión:

```bash
npm run watch
```

Luego en Cursor:
- Presiona **F5** para abrir una ventana de extensión de desarrollo
- Haz cambios en los archivos
- Recarga la ventana (Ctrl+R)

## Más Info

Ver `README.md` y `VSIX_BUILD.md` para detalles completos.
