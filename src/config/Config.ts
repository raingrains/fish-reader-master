/* eslint-disable @typescript-eslint/naming-convention */

export namespace Config {
    /**阅读模式选项 */
    export const ReadModelConst: {id: number, label: string, desc: string}[] = [
        {
            id: 1,
            label: "Output 窗口中阅读",
            desc: ""
        },
        {
            id: 2,
            label: "向当前文档的空行中添加注释",
            desc: ""
        }
    ];

    /**设置选项 */
    export const SettingConst: {id: number, label: string}[] = [
        {
            id: 1,
            label: "设置单行最大字符数"
        },
        {
            id: 2,
            label: "设置单页最大行数"
        }
    ];
}

