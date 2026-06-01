import {
    ArrowOverlay,
    type BrowserElement,
    type EdgeEventCallbackPayload,
    EVENT_TAP,
    type NodeEventCallbackPayload } from "@visuallyjs/browser-ui";

/**
 * View options map node/group types to the template used to render them and to various aspects of the given vertex type's
 * behaviour. They also allow you to map edge types to edge appearance and behaviour, although for simple config
 * you can use the `edges` render option in place of an edge mapping a view (see renderOptions).
 */
const viewOptions = {
    // These are mappings for node type. They are in fact optional; if you don't provide them, VisuallyJs will
    // use a default template. But in most apps you're probably going to want to provide a template for your nodes.
    nodes:{
        // Node mapping for type `hello`
        hello:{
            // This is the template used to render a node of type `hello`
          template:`<div class="vjs-hello">
    {{ label }}
    <div data-vjs-source="true" class="vjs-hello-connect" title="Drag edge to a World node"></div>
  </div>`,
            // event mappings for nodes of type `hello`
            events: {
              [EVENT_TAP]: (p:NodeEventCallbackPayload<BrowserElement>) => {
                alert(`You tapped on a hello node with id ${p.obj.id}`)
              }
            }
        },
        // Node mapping for type `world`
        world:{
            // This is the template used to render a node of type `world`
            template:`<div class="vjs-world" data-vjs-target="true">
    {{ label }}
  </div>`,
            // event mappings for nodes of type `world`
            events: {
              [EVENT_TAP]:(p:NodeEventCallbackPayload<BrowserElement>) => {
                alert(`You tapped on a world node with id ${p.obj.id}`)
              }
            }
        }
    },
    // These are edge mappings. In this app we have one, which applies to all edges because its type is `default`.
    // Note that for many use cases you can setup edge appearance/behaviour in the `edges` renderOption, for settings
    // that should apply to all edges. But for more advanced use cases you're going to want to provide edge mappings.
    edges:{
        default:{
            // Place an Arrow at the target end of every edge
            targetMarker:ArrowOverlay.type,
            events:{
                // on tap, remove the edge
                [EVENT_TAP]:(p:EdgeEventCallbackPayload) => p.model.removeEdge(p.obj)
            }
        }
    }
}

export default viewOptions
