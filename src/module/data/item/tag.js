import { ItemTemplateData } from "./templates/item.js";

export default class TagData extends ItemTemplateData {
    static defineSchema() {
        return {
            ...super.defineSchema(),
            value: new foundry.data.fields.NumberField({
                initial: 1,
                integer: true,
                min: 0,
                required: true,
                nullable: false
            })
        };
    }
}