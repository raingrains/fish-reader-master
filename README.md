<h1 align="center">Fish Reader</h1>
<p align="center">autho by —远远GOGOGO</p>

---

## 简介

这是一个在工作中摸鱼看小说的插件，它可以将小说内容藏进代码注释中，也可以通过vscode的 `输出窗口` 阅读。

## Commands

>在vscode中通过快捷键 <kbd>Ctrl+Shift+P</kbd> 打开命令窗口并选择对应命令执行

|命令|功能|说明|
|-----|-----|-----|
|`Fish Start`|启动|启动后选择 `.txt` 格式的文件打开|
|`Fish Exit`|退出||
|`Fish Jump`|跳转|输入 `:123`，跳转至第123个字符所在位置</br>输入其它文本，跳转至第一个查找匹配位置|

## Keybindings

|按键绑定|功能|
|------|------|
|<kbd>Alt+Left</kbd>|向前翻页|
|<kbd>Alt+Right</kbd>|向后翻页|
|<kbd>Alt+Down</kbd>|老板键|

>以上仅为默认设置，所有快捷键绑定都可以通过 <kbd>文件 > 首选项 > 键盘快捷方式</kbd> 进行更改。

## Configuration

1. >在vscode中通过快捷键 <kbd>Ctrl+,</kbd> 或点击 <kbd>文件 > 首选项 > 设置</kbd> 打开设置界面
2. >依次选择 <kbd> 用户 > 扩展 > FishReader </kbd> ,按照提示更改设置即可。
   
|设置项|数值类型|默认值|说明|
|------|------|------|------|
|`fish.setLineChar`|`number`|`50`|设置单行最大字符数|
|`fish.setPageLine`|`number`|`5`|设置一页最大文本行数|
|`fish.setReadModel`|`1`或`2`|`1`|设置阅读模式。</br>`1-使用Output窗口阅读`</br>`2-插入当前文档空白行阅读`|
   
>所有设置项也可以通过修改 `Setting.json` 完成修改。

## 其他说明

1. 使用插入代码文档阅读时，仅支持 `JavaScript`, `Typescript` 语言。
2. 仅支持阅读本地 `.txt` 格式小说。
3. 会自动记录阅读进度，下一次打开同一个小说时会自动翻到记录位置。

## 版本记录
+ >v1.0.1
   + 添加跳转功能

+ >v1.0.0
   + 支持Output阅读模式
   + 支持EmptyLine阅读模式
   + 支持自动记录书签
   + 支持修改单页行数和单行字符数
