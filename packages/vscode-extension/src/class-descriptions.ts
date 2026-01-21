/**
 * Generate descriptions for DSFR classes
 */
export function getClassDescription(className: string): string {
    const suffix = className.replace(/^fr-/, '');

    // Spacing descriptions
    const spacingMap: Record<string, string> = {
        'm-': 'Margin (all sides)',
        'mt-': 'Margin top',
        'mb-': 'Margin bottom',
        'ml-': 'Margin left',
        'mr-': 'Margin right',
        'mx-': 'Margin horizontal (left + right)',
        'my-': 'Margin vertical (top + bottom)',
        'p-': 'Padding (all sides)',
        'pt-': 'Padding top',
        'pb-': 'Padding bottom',
        'pl-': 'Padding left',
        'pr-': 'Padding right',
        'px-': 'Padding horizontal (left + right)',
        'py-': 'Padding vertical (top + bottom)',
        'gap-': '⚠️ Gap (for flex/grid containers) - Custom utility from dsfr-spacing-utils',
        'stack-': '⚠️ Stack spacing (margin-top on siblings) - Custom utility from dsfr-spacing-utils',
    };

    // Check for responsive prefixes
    const breakpoints = ['sm-', 'md-', 'lg-', 'xl-'];
    let breakpointPrefix = '';
    let cleanSuffix = suffix;
    
    for (const bp of breakpoints) {
        // Handle patterns like "gap-md-2w" where breakpoint is in the middle
        const bpMatch = suffix.match(new RegExp(`^(\\w+-)${bp}(.+)$`));
        if (bpMatch) {
            breakpointPrefix = ` @${bp.replace('-', '')} breakpoint`;
            cleanSuffix = `${bpMatch[1]}${bpMatch[2]}`;
            break;
        }
    }

    // Find matching description
    for (const [prefix, description] of Object.entries(spacingMap)) {
        if (cleanSuffix.startsWith(prefix)) {
            const value = cleanSuffix.replace(prefix, '');
            const cssValue = getSpacingValue(value);
            return `**${description}**${breakpointPrefix}\n\nValue: \`${value}\` (${cssValue})`;
        }
    }

    // Grid classes
    if (suffix.startsWith('grid-')) {
        return `**Grid layout class**\n\n\`${className}\``;
    }
    if (suffix.startsWith('col-')) {
        return `**Grid column class**\n\n\`${className}\``;
    }

    // Default
    return `DSFR class: \`${className}\``;
}

function getSpacingValue(size: string): string {
    const values: Record<string, string> = {
        '0': '0',
        '0-5v': '0.125rem (2px)',
        '1v': '0.25rem (4px)',
        '1-5v': '0.375rem (6px)',
        '2v': '0.5rem (8px)',
        '1w': '0.5rem (8px)',
        '3v': '0.75rem (12px)',
        '4v': '1rem (16px)',
        '2w': '1rem (16px)',
        '5v': '1.25rem (20px)',
        '6v': '1.5rem (24px)',
        '3w': '1.5rem (24px)',
        '7v': '1.75rem (28px)',
        '8v': '2rem (32px)',
        '4w': '2rem (32px)',
        '9v': '2.25rem (36px)',
        '10v': '2.5rem (40px)',
        '5w': '2.5rem (40px)',
        '11v': '2.75rem (44px)',
        '12v': '3rem (48px)',
        '6w': '3rem (48px)',
        '14v': '3.5rem (56px)',
        '7w': '3.5rem (56px)',
        '16v': '4rem (64px)',
        '8w': '4rem (64px)',
    };

    return values[size] || size;
}
