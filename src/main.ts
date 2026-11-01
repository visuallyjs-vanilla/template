import './style.css'

import renderOptions from "./render-options";
import {createSurface} from "@visuallyjs/browser-ui"
import modelOptions from "./model-options.ts";
import {configurePalette} from "./palette.ts";

const app = document.querySelector<HTMLDivElement>('.vjs-template')!
const canvas = app.querySelector<HTMLDivElement>('.vjs-demo-canvas')!
const palette = app.querySelector<HTMLDivElement>('.vjs-demo-palette')!

const surface = createSurface(canvas, renderOptions, modelOptions)

configurePalette(palette, surface)

surface.model.load({
    url:"/dataset.json"
})


const zoomDisplay = document.createElement('div')
zoomDisplay.className = 'vjs-demo-zoom'
palette.prepend(zoomDisplay)
const updateZoom = () => { zoomDisplay.textContent = `Zoom:${surface.getZoom().toFixed(2)}` }
surface.bind('zoom', updateZoom)
surface.model.bind('dataLoadEnd', updateZoom)
updateZoom()
