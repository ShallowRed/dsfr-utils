import * as vscode from 'vscode';
import { getClassDescription } from './class-descriptions';

type ProviderMode = 'html' | 'jsx' | 'vue';

export class DsfrClassProvider implements vscode.CompletionItemProvider {
    private classes: string[];
    private mode: ProviderMode;

    constructor(classes: string[], mode: ProviderMode) {
        this.classes = classes;
        this.mode = mode;
    }

    provideCompletionItems(
        document: vscode.TextDocument,
        position: vscode.Position
    ): vscode.CompletionItem[] | undefined {
        const linePrefix = document.lineAt(position).text.substring(0, position.character);

        // Check if we're in a class/className attribute
        if (!this.isInClassAttribute(linePrefix)) {
            return undefined;
        }

        return this.classes.map((className) => {
            const item = new vscode.CompletionItem(className, vscode.CompletionItemKind.Value);
            item.detail = 'DSFR';
            item.documentation = new vscode.MarkdownString(getClassDescription(className));
            item.insertText = className;
            
            // Boost DSFR classes in sorting
            item.sortText = `0_${className}`;
            
            return item;
        });
    }

    private isInClassAttribute(linePrefix: string): boolean {
        // HTML: class="..." or class='...'
        const htmlClassRegex = /class\s*=\s*["'][^"']*$/i;
        
        // JSX: className="..." or className='...' or className={...}
        const jsxClassNameRegex = /className\s*=\s*["'][^"']*$/i;
        const jsxClassNameBracesRegex = /className\s*=\s*\{[^}]*["'][^"']*$/i;
        
        // Vue: :class="..." or v-bind:class="..."
        const vueClassRegex = /:class\s*=\s*["'][^"']*$/i;

        switch (this.mode) {
            case 'html':
                return htmlClassRegex.test(linePrefix);
            case 'jsx':
                return (
                    jsxClassNameRegex.test(linePrefix) ||
                    jsxClassNameBracesRegex.test(linePrefix) ||
                    htmlClassRegex.test(linePrefix)
                );
            case 'vue':
                return (
                    htmlClassRegex.test(linePrefix) ||
                    vueClassRegex.test(linePrefix)
                );
            default:
                return false;
        }
    }
}
