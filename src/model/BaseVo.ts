export default abstract class BaseVo {
    /**初始化 */
    public abstract initData(data: any): void;
    /**销毁 */
    public abstract destory(): void;
}