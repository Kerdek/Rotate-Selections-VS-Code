import * as vscode from 'vscode'

async function rotateSelections(
e: vscode.TextEditor): Promise<void> {
const s = e.selections
if (s.length < 2) {
vscode.window.showInformationMessage(
  'Rotate Selections: Needs at least 2 cursor selections.')
return }

const
  d = e.document,
  a = s.map(sel => d.getText(sel)),
  n = a.length,
  r = new Array<string>(n)
for (let i = 0; i < n; i++) {
r[i] = a[(i - 1 + n) % n] }
await e.edit(b => {
for (let i = 0; i < n; i++) {
b.replace(s[i], r[i]) } }) }

export function activate(context: vscode.ExtensionContext): void {
context.subscriptions.push(
vscode.commands.registerCommand('rotateSelections.rotate', () => {
const editor = vscode.window.activeTextEditor
editor && rotateSelections(editor) })) }

export function deactivate(): void {}