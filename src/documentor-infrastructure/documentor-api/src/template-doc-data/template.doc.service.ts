// import { TemplateServiceMemory } from "src/template-data/template.service";
// import { ModuleServiceMemory } from "src/module-data/module.service";
// import { DocModuleValue, Project } from "../../../../documentor-core/documentor-core";
// import { Template, Module, TemplateModule, TemplateDoc, TemplateDocModule } from "../../../../documentor-core/documentor-core";

// export class TemplateDocServiceMemory
// {
//     private templateDocs : TemplateDoc[];

//     constructor(private templateServiceMemory: TemplateServiceMemory, private moduleServiceMemory: ModuleServiceMemory)
//     {
//         this.createMemoryData();
//     }

//     async createMemoryData()
//     {
//         this.templateDocs = [];

//         const modules : Module[] = 
//         [
//             new Module("0", "Test Paragraph", "Test description.", "0"),
//             new Module("1", "Test Alinea", "Test description.", "0"),
//             new Module("2", "Test Image", "Test description.", "0"),
//             new Module("3", "Test TOC", "Test description.", "0"),
//             new Module("4", "Test Cover", "Test description.", "0"),
//         ]

//         const templateModules : TemplateModule[] = 
//         [
//             new TemplateModule(modules[0], true, true)
//         ]

//         const template : Template = new Template("0", "TemplateName", templateModules);

//         const templateDoc: TemplateDoc = new TemplateDoc("0", new Project("0", "", "", []), template, "Test Document");

//         templateDoc.setModules([

//             new TemplateDocModule(templateDoc, modules[4], [
//             ]),

//             new TemplateDocModule(templateDoc, modules[3], [
//             ]),

//             new TemplateDocModule(templateDoc, modules[0], [
//                 new DocModuleValue("text",  "Dit is een paragraaf"),
//                 new DocModuleValue("heading",  1),
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText",  {
//                     text: "Test text. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText", {
//                     text: "Afterwards, we got another piece of text. These are both alinea's.",
//                     isBold: true
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText", {
//                     text: "As you can see, there's spaces between alinea's and each alinea has it's own inline text styling.",
//                     isBold: true,
//                     isItalics: true
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[0], [
//                 new DocModuleValue("text",  "Andere Paragraaf"),
//                 new DocModuleValue("heading",  2),
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText", {
//                     text: "We can"
//                 }),
//                 new DocModuleValue("alineaText", {
//                     text: " even set",
//                     isItalics: true
//                 }),
//                 new DocModuleValue("alineaText", {
//                     text: " the styling of",
//                     isBold: true
//                 }),
//                 new DocModuleValue("alineaText", {
//                     text: " parts of the text",
//                     isItalics: true,
//                     isBold: true,
//                 }),
//                 new DocModuleValue("alineaText", {
//                     text: " individually.",
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[0], [
//                 new DocModuleValue("text",  "Een na laatste Paragraaf"),
//                 new DocModuleValue("heading",  2),
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText", {
//                     text: "Which is pretty neat."
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[2], [
//                 new DocModuleValue("url", "https://t4.ftcdn.net/jpg/06/49/93/63/360_F_649936361_mfgOgwEfzGHL3oY6Wa9BoykHuQoMMyUs.jpg"),
//                 new DocModuleValue("text", "Picture of a real (not AI) cat."),
//                 new DocModuleValue("width", 400),
//                 new DocModuleValue("height", 250),
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText", {
//                     text: "The above image and image text combo is one module. All numbered lists (paragraph numbers, image numbers, ...) are automatically and correctly generated, "
//                 }),
//                 new DocModuleValue("alineaText", {
//                     text: "which is cool.",
//                     isBold: true
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText", {
//                     break: 1,
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[0], [
//                 new DocModuleValue("text",  "Laatste Paragraaf"),
//                 new DocModuleValue("heading",  1),
//                 new DocModuleValue("isPageBreak", true)
//             ]),

//             new TemplateDocModule(templateDoc, modules[1], [
//                 new DocModuleValue("alineaText", {
//                     text: "This is the End."
//                 }),
//             ]),

//             new TemplateDocModule(templateDoc, modules[0], [
//                 new DocModuleValue("text",  "Laatste Sub Paragraaf"),
//                 new DocModuleValue("heading",  2),
//             ]),

//             new TemplateDocModule(templateDoc, modules[2], [
//                 new DocModuleValue("url", "https://images.nightcafe.studio/jobs/ZONGYmtqLZOCZLxsUASV/ZONGYmtqLZOCZLxsUASV--3--lmqvs_7.8125x-real-esrgan-x4-plus.jpg?tr=w-1600,c-at_max"),
//                 new DocModuleValue("text", "A second image of a real (not AI) cat."),
//                 new DocModuleValue("width", 200),
//                 new DocModuleValue("height", 200),
//             ]),
//         ]);

//         this.templateDocs.push(templateDoc);
//     }

//     async getAll(): Promise<TemplateDoc[]>
//     {
//         return this.templateDocs;
//     }

//     async get(idTemplateDoc: string): Promise<TemplateDoc>
//     {
//         let templateDocToReturn : TemplateDoc = null;

//         this.templateDocs.forEach(element => {
//             if (element._id == idTemplateDoc)
//             {
//                 templateDocToReturn = element;
//             }
//         });

//         return templateDocToReturn;
//     }
// }