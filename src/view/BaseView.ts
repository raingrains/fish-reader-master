export default abstract class BaseView {
    public abstract init(): boolean;
    public abstract show(msg: string[]): void;
    public abstract hide(): void;
    public abstract getLineNum(): number;
}