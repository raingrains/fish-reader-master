import BaseVo from "./BaseVo";

export default class BookVo extends BaseVo {
    /**内容 */
    content: string = "";
    /**书籍标记 */
    key: string = "";

    public initData(data: any): void {
        this.content = data.content;
        this.key = data.key;
    }
    
    public destory(): void {
        
    }
}