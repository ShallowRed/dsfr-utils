import * as vscode from 'vscode';
import { DsfrClassProvider } from './class-provider';
import { getConfiguration, ClassCategories } from './configuration';
import { DSFR_CLASSES } from './dsfr-classes';

let htmlDisposables: vscode.Disposable[] = [];
let jsxDisposables: vscode.Disposable[] = [];
let vueDisposables: vscode.Disposable[] = [];

export function activate(context: vscode.ExtensionContext): void {
    console.log('DSFR IntelliSense is now active');

    // Initial registration
    registerProviders();

    // Re-register on configuration change
    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration((e) => {
            if (e.affectsConfiguration('dsfrIntellisense')) {
                unregisterAllProviders();
                registerProviders();
            }
        })
    );

    // Command to manually reload
    context.subscriptions.push(
        vscode.commands.registerCommand('dsfrIntellisense.reloadClasses', () => {
            unregisterAllProviders();
            registerProviders();
            vscode.window.showInformationMessage('DSFR IntelliSense: Classes reloaded');
        })
    );
}

function registerProviders(): void {
    const config = getConfiguration();
    const classes = getFilteredClasses(config.classCategories);
    
    if (classes.length === 0) {
        console.log('DSFR IntelliSense: No classes enabled');
        return;
    }

    console.log(`DSFR IntelliSense: Loaded ${classes.length} classes`);

    // Register HTML providers (class="...")
    const htmlProvider = new DsfrClassProvider(classes, 'html');
    config.htmlLanguages.forEach((lang) => {
        htmlDisposables.push(
            vscode.languages.registerCompletionItemProvider(
                { language: lang, scheme: 'file' },
                htmlProvider,
                '"', "'", ' '
            )
        );
    });

    // Register JSX providers (className="...")
    const jsxProvider = new DsfrClassProvider(classes, 'jsx');
    config.jsxLanguages.forEach((lang) => {
        jsxDisposables.push(
            vscode.languages.registerCompletionItemProvider(
                { language: lang, scheme: 'file' },
                jsxProvider,
                '"', "'", ' '
            )
        );
    });

    // Register Vue providers
    const vueProvider = new DsfrClassProvider(classes, 'vue');
    config.vueLanguages.forEach((lang) => {
        vueDisposables.push(
            vscode.languages.registerCompletionItemProvider(
                { language: lang, scheme: 'file' },
                vueProvider,
                '"', "'", ' '
            )
        );
    });
}

function unregisterAllProviders(): void {
    htmlDisposables.forEach((d) => d.dispose());
    jsxDisposables.forEach((d) => d.dispose());
    vueDisposables.forEach((d) => d.dispose());
    htmlDisposables = [];
    jsxDisposables = [];
    vueDisposables = [];
}

function getFilteredClasses(categories: ClassCategories): string[] {
    const classes: string[] = [];

    // If allClasses is enabled, return everything
    if (categories.allClasses) {
        return DSFR_CLASSES.all;
    }

    if (categories.spacingMargin) {
        classes.push(...DSFR_CLASSES.spacingMargin);
    }
    if (categories.spacingPadding) {
        classes.push(...DSFR_CLASSES.spacingPadding);
    }
    if (categories.spacingGap) {
        classes.push(...DSFR_CLASSES.spacingGap);
    }
    if (categories.spacingStack) {
        classes.push(...DSFR_CLASSES.spacingStack);
    }
    if (categories.grid) {
        classes.push(...DSFR_CLASSES.grid);
    }
    if (categories.typography) {
        classes.push(...DSFR_CLASSES.typography);
    }
    if (categories.colors) {
        classes.push(...DSFR_CLASSES.colors);
    }
    if (categories.utilities) {
        classes.push(...DSFR_CLASSES.utilities);
    }

    // Remove duplicates and sort
    return [...new Set(classes)].sort();
}

export function deactivate(): void {
    unregisterAllProviders();
}
