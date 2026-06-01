import {type BrowserElement, Palette, Surface} from "@visuallyjs/browser-ui";
import greetings from "./greetings.ts";

export function configurePalette(paletteContainer:BrowserElement, surface:Surface) {
    new Palette(surface, {
        source:paletteContainer,
        contentTemplate:`<r-each in="greetings" key="lang">
    <div data-vjs-type="hello" data-vjs-lang="{{lang}}" class="vjs-hello" data-vjs-label="{{h}}">{{h}}</div>
</r-each>
<r-each in="greetings" key="lang">
    <div data-vjs-type="world" data-vjs-lang="{{lang}}" class="vjs-world" data-vjs-label="{{w}}">{{w}}</div>
</r-each>`,
        data:{greetings}
    })
}
