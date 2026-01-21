/**
 * DSFR class definitions organized by category
 */

// Spacing sizes used in DSFR
const SPACING_SIZES = [
    '0', '0-5v', '1v', '1-5v', '2v', '1w', '3v', '4v', '2w', 
    '5v', '6v', '3w', '7v', '8v', '4w', '9v', '10v', '5w', 
    '11v', '12v', '6w', '14v', '7w', '16v', '8w'
];

const BREAKPOINTS = ['', 'sm-', 'md-', 'lg-', 'xl-'];

// Generate responsive margin classes
function generateMarginClasses(): string[] {
    const directions = ['m', 'mt', 'mb', 'ml', 'mr', 'mx', 'my'];
    const classes: string[] = [];

    for (const dir of directions) {
        for (const size of SPACING_SIZES) {
            // Base class: fr-m-2w
            classes.push(`fr-${dir}-${size}`);
            // Responsive: fr-m-md-2w
            for (const bp of BREAKPOINTS.slice(1)) {
                classes.push(`fr-${dir}-${bp}${size}`);
            }
        }
    }

    // Add auto margins
    classes.push('fr-m-auto', 'fr-mx-auto', 'fr-my-auto', 'fr-ml-auto', 'fr-mr-auto');
    
    return classes;
}

// Generate responsive padding classes
function generatePaddingClasses(): string[] {
    const directions = ['p', 'pt', 'pb', 'pl', 'pr', 'px', 'py'];
    const classes: string[] = [];

    for (const dir of directions) {
        for (const size of SPACING_SIZES) {
            // Base class: fr-p-2w
            classes.push(`fr-${dir}-${size}`);
            // Responsive: fr-p-md-2w
            for (const bp of BREAKPOINTS.slice(1)) {
                classes.push(`fr-${dir}-${bp}${size}`);
            }
        }
    }

    return classes;
}

// Generate gap classes (custom from @dsfr-utils/spacing)
function generateGapClasses(): string[] {
    const classes: string[] = [];
    
    for (const size of SPACING_SIZES) {
        // Base class: fr-gap-2w
        classes.push(`fr-gap-${size}`);
        // Responsive: fr-gap-md-2w
        for (const bp of BREAKPOINTS.slice(1)) {
            classes.push(`fr-gap-${bp}${size}`);
        }
    }

    return classes;
}

// Generate stack classes (custom from @dsfr-utils/spacing)
function generateStackClasses(): string[] {
    const classes: string[] = [];
    
    for (const size of SPACING_SIZES) {
        // Base class: fr-stack-2w
        classes.push(`fr-stack-${size}`);
        // Responsive: fr-stack-md-2w
        for (const bp of BREAKPOINTS.slice(1)) {
            classes.push(`fr-stack-${bp}${size}`);
        }
    }

    return classes;
}

// Grid classes
function generateGridClasses(): string[] {
    return [
        // Container
        'fr-container', 'fr-container--fluid',
        'fr-container-sm', 'fr-container-md', 'fr-container-lg', 'fr-container-xl',
        
        // Grid
        'fr-grid-row', 'fr-grid-row--gutters', 'fr-grid-row--center', 
        'fr-grid-row--right', 'fr-grid-row--middle', 'fr-grid-row--bottom',
        
        // Columns
        ...Array.from({ length: 12 }, (_, i) => `fr-col-${i + 1}`),
        ...Array.from({ length: 12 }, (_, i) => `fr-col-sm-${i + 1}`),
        ...Array.from({ length: 12 }, (_, i) => `fr-col-md-${i + 1}`),
        ...Array.from({ length: 12 }, (_, i) => `fr-col-lg-${i + 1}`),
        ...Array.from({ length: 12 }, (_, i) => `fr-col-xl-${i + 1}`),
        'fr-col', 'fr-col-auto',
        
        // Offset
        ...Array.from({ length: 11 }, (_, i) => `fr-col-offset-${i + 1}`),
        ...Array.from({ length: 11 }, (_, i) => `fr-col-offset-sm-${i + 1}`),
        ...Array.from({ length: 11 }, (_, i) => `fr-col-offset-md-${i + 1}`),
        ...Array.from({ length: 11 }, (_, i) => `fr-col-offset-lg-${i + 1}`),
        ...Array.from({ length: 11 }, (_, i) => `fr-col-offset-xl-${i + 1}`),
    ];
}

// Typography classes
function generateTypographyClasses(): string[] {
    return [
        // Text sizes
        'fr-text--xs', 'fr-text--sm', 'fr-text--md', 'fr-text--lg', 'fr-text--xl',
        'fr-text--lead',
        
        // Text styles
        'fr-text--regular', 'fr-text--bold', 'fr-text--heavy',
        'fr-text--alt', 'fr-text--light',
        
        // Headings
        'fr-h1', 'fr-h2', 'fr-h3', 'fr-h4', 'fr-h5', 'fr-h6',
        'fr-display--xs', 'fr-display--sm', 'fr-display--md', 'fr-display--lg', 'fr-display--xl',
        
        // Alignment
        'fr-text--left', 'fr-text--center', 'fr-text--right',
        
        // Colors
        'fr-text--mention-grey', 'fr-text--disabled',
        'fr-text--error', 'fr-text--warning', 'fr-text--success', 'fr-text--info',
    ];
}

// Color utility classes
function generateColorClasses(): string[] {
    return [
        // Backgrounds
        'fr-background--alt-grey', 'fr-background--default-grey',
        'fr-background--contrast-grey', 'fr-background--raised-grey',
        'fr-background--open-blue-france', 'fr-background--flat-blue-france',
        
        // Text colors
        'fr-text-action-high--blue-france',
        'fr-text-default--grey', 'fr-text-mention-grey', 'fr-text-disabled-grey',
        'fr-text-label--blue-france', 'fr-text-label--red-marianne',
        
        // Borders
        'fr-border--default-grey', 'fr-border--open-blue-france',
    ];
}

// Utility classes
function generateUtilityClasses(): string[] {
    return [
        // Display
        'fr-hidden', 'fr-unhidden', 'fr-displayed',
        'fr-hidden-sm', 'fr-hidden-md', 'fr-hidden-lg', 'fr-hidden-xl',
        'fr-unhidden-sm', 'fr-unhidden-md', 'fr-unhidden-lg', 'fr-unhidden-xl',
        
        // Visibility
        'fr-sr-only', 'fr-toggle--no-border',
        
        // Layout
        'fr-enlarge-link', 'fr-responsive-img', 'fr-ratio-*',
        
        // Lists
        'fr-raw-list', 'fr-raw-link',
    ];
}

// Export all classes organized by category
export const DSFR_CLASSES = {
    spacingMargin: generateMarginClasses(),
    spacingPadding: generatePaddingClasses(),
    spacingGap: generateGapClasses(),
    spacingStack: generateStackClasses(),
    grid: generateGridClasses(),
    typography: generateTypographyClasses(),
    colors: generateColorClasses(),
    utilities: generateUtilityClasses(),
    
    // All classes combined
    get all(): string[] {
        return [
            ...this.spacingMargin,
            ...this.spacingPadding,
            ...this.spacingGap,
            ...this.spacingStack,
            ...this.grid,
            ...this.typography,
            ...this.colors,
            ...this.utilities,
        ];
    }
};
