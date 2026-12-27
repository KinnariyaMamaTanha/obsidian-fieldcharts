import { Plugin, MarkdownRenderChild, Modal } from "obsidian";
import { mount } from "./chart.js";
const example =
  "type: line\ntitle: Training loss\nx: Step\ny: Loss\nseries:\n  - name: A\n    data: [1, 0.75, 0.58, 0.46]\n  - name: B\n    data: [1, 0.67, 0.44, 0.32]";
class Preview extends Modal {
  onOpen() {
    this.stop = mount(
      this.contentEl.createDiv({ cls: "fieldcharts" }),
      example,
    );
  }
  onClose() {
    this.stop?.();
    this.contentEl.empty();
  }
}
export default class Fieldcharts extends Plugin {
  onload() {
    this.addCommand({
      id: "preview",
      name: "Preview example chart",
      callback: () => new Preview(this.app).open(),
    });
    this.registerMarkdownCodeBlockProcessor("chart", (source, element, ctx) => {
      const host = element.createDiv({ cls: "fieldcharts" });
      const child = new MarkdownRenderChild(host);
      child.onload = () => {
        const io = new host.ownerDocument.defaultView.IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              io.disconnect();
              child.register(mount(host, source));
            }
          },
          { rootMargin: "320px" },
        );
        io.observe(host);
        child.register(() => io.disconnect());
      };
      ctx.addChild(child);
    });
  }
}
