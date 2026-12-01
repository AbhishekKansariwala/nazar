import * as react_jsx_runtime from 'react/jsx-runtime';
import { Accordion as Accordion$1 } from '@base-ui/react/accordion';
import * as react from 'react';
import { ReactNode, HTMLAttributes, ReactElement, CSSProperties, LiHTMLAttributes, ComponentProps, MouseEvent, Key, TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes, ButtonHTMLAttributes, FieldsetHTMLAttributes, InputHTMLAttributes, TextareaHTMLAttributes, LabelHTMLAttributes, RefObject } from 'react';
import * as tailwind_variants from 'tailwind-variants';
import { VariantProps } from 'tailwind-variants';
import { AlertDialog as AlertDialog$1 } from '@base-ui/react/alert-dialog';
import { Autocomplete as Autocomplete$1 } from '@base-ui/react/autocomplete';
import { Avatar as Avatar$1 } from '@base-ui/react/avatar';
import { ButtonProps as ButtonProps$1 } from '@base-ui/react/button';
import { Separator as Separator$1 } from '@base-ui/react/separator';
import { DayPicker, DateRange, DayButton } from 'react-day-picker';
import useEmblaCarousel from 'embla-carousel-react';
import { CheckboxRoot } from '@base-ui/react/checkbox';
import { CheckboxGroup as CheckboxGroup$1 } from '@base-ui/react/checkbox-group';
import { Collapsible as Collapsible$1 } from '@base-ui/react/collapsible';
import { Combobox } from '@base-ui/react/combobox';
import { Select as Select$1 } from '@base-ui/react/select';
import { Command as Command$1 } from 'cmdk';
import { ContextMenu as ContextMenu$1 } from '@base-ui/react/context-menu';
import { Menu as Menu$1 } from '@base-ui/react/menu';
import { Drawer as Drawer$1 } from '@base-ui/react/drawer';
import { Field as Field$1 } from '@base-ui/react/field';
import { Tooltip as Tooltip$1 } from '@base-ui/react/tooltip';
import { UseFormProps, SubmitHandler, UseFormReturn, ControllerProps, ControllerRenderProps, FieldValues, ControllerFieldState, UseFormStateReturn, RegisterOptions } from 'react-hook-form';
import * as zustand from 'zustand';
import { Menubar as Menubar$1 } from '@base-ui/react/menubar';
import { Meter as Meter$1 } from '@base-ui/react/meter';
import { Dialog as Dialog$1 } from '@base-ui/react/dialog';
import { NavigationMenu } from '@base-ui/react/navigation-menu';
import { NumberField as NumberField$1 } from '@base-ui/react/number-field';
import { OTPField as OTPField$1 } from '@base-ui/react/otp-field';
import { Popover as Popover$1 } from '@base-ui/react/popover';
import { PreviewCard as PreviewCard$1 } from '@base-ui/react/preview-card';
import { ProgressRoot, Progress } from '@base-ui/react/progress';
import { RadioRoot } from '@base-ui/react/radio';
import { RadioGroupProps as RadioGroupProps$1 } from '@base-ui/react/radio-group';
import { SeparatorProps as SeparatorProps$1, PanelProps, GroupProps } from 'react-resizable-panels';
import { ScrollArea as ScrollArea$1 } from '@base-ui/react/scroll-area';
import { Slider as Slider$1 } from '@base-ui/react/slider';
import { Switch as Switch$1 } from '@base-ui/react/switch';
import { Tabs as Tabs$1 } from '@base-ui/react/tabs';
import { ToggleProps as ToggleProps$1 } from '@base-ui/react/toggle';
import { ToggleGroupProps as ToggleGroupProps$1 } from '@base-ui/react/toggle-group';
import { Toolbar as Toolbar$1 } from '@base-ui/react/toolbar';
export { cn } from 'cn';
export { mergeProps } from '@base-ui/react/merge-props';
export { useRender } from '@base-ui/react/use-render';

interface AccordionProps extends Omit<Accordion$1.Root.Props<string>, 'value' | 'defaultValue' | 'multiple' | 'onValueChange'> {
    type?: 'single' | 'multiple';
    className?: string;
    children?: ReactNode;
    allowsMultipleExpanded?: boolean;
    expandedKeys?: Iterable<string>;
    defaultExpandedKeys?: Iterable<string>;
    onExpandedChange?: (keys: Set<string>) => void;
}
interface AccordionItemProps extends Omit<Accordion$1.Item.Props, 'value' | 'disabled'> {
    id?: string;
    value?: string;
    isDisabled?: boolean;
}
declare function Accordion({ className, children, type, allowsMultipleExpanded, expandedKeys, defaultExpandedKeys, onExpandedChange, ...props }: AccordionProps): react_jsx_runtime.JSX.Element;
interface AccordionTriggerProps extends Accordion$1.Trigger.Props {
    children?: ReactNode;
}
/** Renders an accordion header + trigger with a chevron affordance. */
declare function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps): react_jsx_runtime.JSX.Element;
interface AccordionPanelProps extends Accordion$1.Panel.Props {
    children?: ReactNode;
}
declare function AccordionPanel({ className, children, ...props }: AccordionPanelProps): react_jsx_runtime.JSX.Element;
/** Alias of `AccordionPanel` matching the shadcn naming. */
declare const AccordionContent: typeof AccordionPanel;
declare function AccordionItem({ id, value, isDisabled, className, children, ...props }: AccordionItemProps): react_jsx_runtime.JSX.Element;

declare const button: tailwind_variants.TVReturnType<{
    variant: {
        default: string[];
        primary: string[];
        outline: string[];
        quiet: string[];
        danger: string[];
        link: string[];
        zero: string[];
    };
    size: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        icon: string;
        'icon-xs': string;
        'icon-sm': string;
        'icon-lg': string;
    };
}, undefined, string[], {
    variant: {
        default: string[];
        primary: string[];
        outline: string[];
        quiet: string[];
        danger: string[];
        link: string[];
        zero: string[];
    };
    size: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        icon: string;
        'icon-xs': string;
        'icon-sm': string;
        'icon-lg': string;
    };
}, undefined, tailwind_variants.TVReturnType<{
    variant: {
        default: string[];
        primary: string[];
        outline: string[];
        quiet: string[];
        danger: string[];
        link: string[];
        zero: string[];
    };
    size: {
        xs: string;
        sm: string;
        md: string;
        lg: string;
        xl: string;
        icon: string;
        'icon-xs': string;
        'icon-sm': string;
        'icon-lg': string;
    };
}, undefined, string[], unknown, unknown, undefined>>;
type ButtonVariants = VariantProps<typeof button>;
declare const inputField: tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        quiet: string;
    };
}, undefined, string[], {
    variant: {
        default: string;
        quiet: string;
    };
}, undefined, tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        quiet: string;
    };
}, undefined, string[], unknown, unknown, undefined>>;
type InputFieldVariants = VariantProps<typeof inputField>;
declare const alert: tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        danger: string[];
    };
}, undefined, string[], {
    variant: {
        default: string;
        danger: string[];
    };
}, undefined, tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        danger: string[];
    };
}, undefined, string[], unknown, unknown, undefined>>;
type AlertVariants = VariantProps<typeof alert>;
declare const emptyMedia: tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        icon: string;
    };
}, undefined, "flex shrink-0 items-center justify-center mb-2 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-6", {
    variant: {
        default: string;
        icon: string;
    };
}, undefined, tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        icon: string;
    };
}, undefined, "flex shrink-0 items-center justify-center mb-2 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-6", unknown, unknown, undefined>>;
type EmptyMediaVariants = VariantProps<typeof emptyMedia>;
declare const badge: tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        primary: string;
        outline: string;
        success: string;
        warning: string;
        error: string;
        info: string;
        slate: string;
        gray: string;
        zinc: string;
        neutral: string;
        stone: string;
        red: string;
        orange: string;
        amber: string;
        yellow: string;
        lime: string;
        green: string;
        emerald: string;
        teal: string;
        cyan: string;
        sky: string;
        blue: string;
        indigo: string;
        violet: string;
        purple: string;
        fuchsia: string;
        pink: string;
        rose: string;
    };
    size: {
        sm: string;
        md: string;
    };
}, undefined, string[], {
    variant: {
        default: string;
        primary: string;
        outline: string;
        success: string;
        warning: string;
        error: string;
        info: string;
        slate: string;
        gray: string;
        zinc: string;
        neutral: string;
        stone: string;
        red: string;
        orange: string;
        amber: string;
        yellow: string;
        lime: string;
        green: string;
        emerald: string;
        teal: string;
        cyan: string;
        sky: string;
        blue: string;
        indigo: string;
        violet: string;
        purple: string;
        fuchsia: string;
        pink: string;
        rose: string;
    };
    size: {
        sm: string;
        md: string;
    };
}, undefined, tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        primary: string;
        outline: string;
        success: string;
        warning: string;
        error: string;
        info: string;
        slate: string;
        gray: string;
        zinc: string;
        neutral: string;
        stone: string;
        red: string;
        orange: string;
        amber: string;
        yellow: string;
        lime: string;
        green: string;
        emerald: string;
        teal: string;
        cyan: string;
        sky: string;
        blue: string;
        indigo: string;
        violet: string;
        purple: string;
        fuchsia: string;
        pink: string;
        rose: string;
    };
    size: {
        sm: string;
        md: string;
    };
}, undefined, string[], unknown, unknown, undefined>>;
type BadgeVariants = VariantProps<typeof badge>;
declare const avatar: tailwind_variants.TVReturnType<{
    size: {
        xs: {
            root: string;
            fallback: string;
        };
        sm: {
            root: string;
            fallback: string;
        };
        md: {
            root: string;
            fallback: string;
        };
        lg: {
            root: string;
            fallback: string;
        };
        xl: {
            root: string;
            fallback: string;
        };
    };
}, {
    root: string[];
    image: string;
    fallback: string[];
}, undefined, {
    size: {
        xs: {
            root: string;
            fallback: string;
        };
        sm: {
            root: string;
            fallback: string;
        };
        md: {
            root: string;
            fallback: string;
        };
        lg: {
            root: string;
            fallback: string;
        };
        xl: {
            root: string;
            fallback: string;
        };
    };
}, {
    root: string[];
    image: string;
    fallback: string[];
}, tailwind_variants.TVReturnType<{
    size: {
        xs: {
            root: string;
            fallback: string;
        };
        sm: {
            root: string;
            fallback: string;
        };
        md: {
            root: string;
            fallback: string;
        };
        lg: {
            root: string;
            fallback: string;
        };
        xl: {
            root: string;
            fallback: string;
        };
    };
}, {
    root: string[];
    image: string;
    fallback: string[];
}, undefined, unknown, unknown, undefined>>;
type AvatarVariants = VariantProps<typeof avatar>;
declare const tag: tailwind_variants.TVReturnType<{
    variant: {
        default: {
            base: string;
        };
        outline: {
            base: string;
        };
        primary: {
            base: string;
        };
    };
}, {
    base: string[];
    removeButton: string[];
}, undefined, {
    variant: {
        default: {
            base: string;
        };
        outline: {
            base: string;
        };
        primary: {
            base: string;
        };
    };
}, {
    base: string[];
    removeButton: string[];
}, tailwind_variants.TVReturnType<{
    variant: {
        default: {
            base: string;
        };
        outline: {
            base: string;
        };
        primary: {
            base: string;
        };
    };
}, {
    base: string[];
    removeButton: string[];
}, undefined, unknown, unknown, undefined>>;
type TagVariants = VariantProps<typeof tag>;

interface AlertProps extends HTMLAttributes<HTMLDivElement>, AlertVariants {
}
declare const Alert: react.ForwardRefExoticComponent<AlertProps & react.RefAttributes<HTMLDivElement>>;
declare const AlertTitle: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
declare const AlertDescription: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;

interface DialogRenderProps {
    close: () => void;
}
interface DialogProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    children?: ReactNode | ((props: DialogRenderProps) => ReactNode);
    title?: ReactNode;
    description?: ReactNode;
}
declare function Dialog({ title, description, children, className, ...props }: DialogProps): react_jsx_runtime.JSX.Element;

interface AlertDialogProps extends DialogProps {
    title?: ReactNode;
    description?: ReactNode;
    isDanger?: boolean;
    isConfirmDisabled?: boolean;
    confirmLabel?: ReactNode;
    cancelLabel?: ReactNode;
    /** Called on confirm. When it returns a promise the dialog stays open until it resolves. */
    onConfirm?: () => unknown;
    onCancel?: () => void;
}
declare function AlertDialog({ title, description, isDanger, isConfirmDisabled, confirmLabel, cancelLabel, onConfirm, onCancel, className, children, ...props }: AlertDialogProps): react_jsx_runtime.JSX.Element;
/** Explicit, shadcn-style parts. */
interface AlertDialogTitleProps extends AlertDialog$1.Title.Props {
}
declare function AlertDialogTitle({ className, ...props }: AlertDialogTitleProps): react_jsx_runtime.JSX.Element;
interface AlertDialogDescriptionProps extends AlertDialog$1.Description.Props {
}
declare function AlertDialogDescription({ className, ...props }: AlertDialogDescriptionProps): react_jsx_runtime.JSX.Element;
interface AlertDialogCancelProps extends AlertDialog$1.Close.Props {
}
declare function AlertDialogCancel({ render, ...props }: AlertDialogCancelProps): react_jsx_runtime.JSX.Element;
interface AlertDialogActionProps extends AlertDialog$1.Close.Props {
}
declare function AlertDialogAction({ render, ...props }: AlertDialogActionProps): react_jsx_runtime.JSX.Element;

interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
    ratio?: number;
}
declare function AspectRatio({ ratio, className, style, children, ...props }: AspectRatioProps): react_jsx_runtime.JSX.Element;

interface AutocompleteProps extends Omit<Autocomplete$1.Root.Props<string>, 'children' | 'items' | 'inline'> {
    items: readonly string[];
    label?: ReactNode;
    placeholder?: string;
    /** Compat alias for the Base UI `disabled` prop. */
    isDisabled?: boolean;
    /**
     * Called with the new input value after Base UI's own `onValueChange` handler runs,
     * and only when the change was not canceled. Use `onValueChange` instead when you
     * need the raw Base UI event details (including canceled changes).
     */
    onChange?: (value: string) => void;
    /** Shows a clear button (`Autocomplete.Clear`) while the input has a value. */
    showClear?: boolean;
    className?: string;
    inputProps?: Autocomplete$1.Input.Props;
    positionerProps?: Autocomplete$1.Positioner.Props;
    renderItem?: (item: string) => ReactNode;
    emptyMessage?: ReactNode;
}
declare const Autocomplete: react.ForwardRefExoticComponent<AutocompleteProps & react.RefAttributes<HTMLInputElement>>;

interface AvatarProps extends Avatar$1.Root.Props {
    src?: string;
    alt?: string;
    fallback?: ReactNode;
    size?: AvatarVariants['size'];
}
declare function Avatar({ src, alt, fallback, size, className, children, ...props }: AvatarProps): react_jsx_runtime.JSX.Element;
interface AvatarImageProps extends Avatar$1.Image.Props {
}
declare function AvatarImage({ className, ...props }: AvatarImageProps): react_jsx_runtime.JSX.Element;
interface AvatarFallbackProps extends Avatar$1.Fallback.Props {
}
declare function AvatarFallback({ className, ...props }: AvatarFallbackProps): react_jsx_runtime.JSX.Element;
interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
}
/** Overlapping stack of `Avatar`s. */
declare function AvatarGroup({ className, ...props }: AvatarGroupProps): react_jsx_runtime.JSX.Element;

/**
 * A Base UI compatible `render` prop.
 *
 * Either a React element that the component composes with, or a function that
 * receives the resolved props and the component state and returns an element.
 */
type RenderProp<P = Record<string, unknown>, S = Record<string, unknown>> = ReactElement | ((props: P, state: S) => ReactElement);
/**
 * Resolves a render prop to a React element.
 *
 * Prop merging is delegated to Base UI's `mergeProps` so that event handlers are
 * chained, `style` objects are merged and `className` strings are joined instead
 * of the render element blindly overwriting the component's own props.
 *
 * @param render - Either a React element or a function that returns one
 * @param props - Props to merge/pass to the render prop
 * @param defaultElement - Fallback element if render is not provided
 * @returns The resolved React element
 *
 * @example
 * // Element form - props are merged onto the element
 * <Button render={<a href="/foo" />}>Click</Button>
 *
 * // Function form - you control prop spreading
 * <Button render={(props) => <a {...props} href="/foo">Click</a>} />
 */
declare function resolveRender<P extends Record<string, unknown>, S = Record<string, unknown>>(render: RenderProp<P, S> | undefined, props: P, defaultElement: ReactElement, state?: S): ReactElement;

interface BadgeRenderProps {
    className: string;
    children?: ReactNode;
    [key: string]: unknown;
}
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariants['variant'];
    size?: BadgeVariants['size'];
    /** Replace the rendered element, e.g. `render={<a href="/x" />}`. */
    render?: RenderProp<BadgeRenderProps>;
}
declare function Badge({ variant, size, render, className, children, ...props }: BadgeProps): react.ReactElement<unknown, string | react.JSXElementConstructor<any>>;

declare const Breakpoints: readonly ["base", "sm", "md", "lg", "xl", "2xl"];
type Breakpoint$1 = (typeof Breakpoints)[number];
type Responsive$1<T> = T | Partial<Record<Breakpoint$1, T>>;
type ColorName = 'gray' | 'slate' | 'zinc' | 'neutral' | 'stone' | 'red' | 'orange' | 'amber' | 'yellow' | 'lime' | 'green' | 'emerald' | 'teal' | 'cyan' | 'sky' | 'blue' | 'indigo' | 'violet' | 'purple' | 'fuchsia' | 'pink' | 'rose';
type ColorShade = '50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '950';
type TailwindColor = `${ColorName}-${ColorShade}`;
type SemanticColor = 'primary' | 'secondary' | 'muted' | 'strong' | 'inverted' | 'disabled' | 'transparent';
type SurfaceColor = 'surface' | 'surface-raised' | 'surface-sunken' | 'surface-overlay' | 'surface-inverted' | 'surface-disabled';
type InteractiveColor = 'interactive' | 'interactive-hover' | 'interactive-pressed';
type FontColor = SemanticColor | ColorName | TailwindColor | true;
type BackgroundColor = SemanticColor | SurfaceColor | InteractiveColor | ColorName | TailwindColor | true;
type BorderColor = SemanticColor | ColorName | TailwindColor | true;
type StrokeColor = FontColor;
type FillColor = FontColor;
type Spacing = '0' | 'px' | '0.5' | '1' | '1.5' | '2' | '2.5' | '3' | '3.5' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | '14' | '16' | '20' | '24' | '28' | '32' | '36' | '40' | '44' | '48' | '52' | '56' | '60' | '64' | '72' | '80' | '96';
type NegativeSpacing = '-px' | '-0.5' | '-1' | '-1.5' | '-2' | '-2.5' | '-3' | '-3.5' | '-4' | '-5' | '-6' | '-7' | '-8' | '-9' | '-10' | '-11' | '-12' | '-14' | '-16' | '-20' | '-24';
type Padding = Spacing | true;
type Margin = Spacing | NegativeSpacing | 'auto';
type Gap = Spacing | true;
type Position = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
type Overflow = 'visible' | 'hidden' | 'clip' | 'scroll' | 'auto';
type Display = 'none' | 'inline' | 'inline-block' | 'block';
type Cursor = 'auto' | 'default' | 'pointer' | 'wait' | 'text' | 'move' | 'help' | 'not-allowed' | 'none' | 'grab' | 'grabbing';
type Border = true | 'top' | 'right' | 'bottom' | 'left' | 'none';
type BorderWidth = 'sm' | 'md' | 'lg' | 'xl';
type BorderRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full' | true;
type BoxShadow = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'inner' | true;
type FontSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';
type HeadingSize = 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl' | '9xl';
type FontWeight = 'thin' | 'extralight' | 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | 'black';
type TextWrap = 'wrap' | 'nowrap' | 'pretty' | 'balance';
type TextAlign = 'left' | 'center' | 'right';
type TextTransform = 'capitalize' | 'uppercase' | 'lowercase' | 'none';
type LetterSpacing = 'tighter' | 'tight' | 'normal' | 'wide' | 'wider' | 'widest';
type LineHeight = 'none' | 'tight' | 'snug' | 'normal' | 'relaxed' | 'loose' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10';
type Whitespace = 'normal' | 'nowrap' | 'pre' | 'pre-line' | 'pre-wrap' | 'break-spaces';
type WordBreak = 'normal' | 'words' | 'all' | 'keep';
type VerticalAlign = 'baseline' | 'top' | 'middle' | 'bottom' | 'text-top' | 'text-bottom' | 'sub' | 'super';
type TextDecorationStyle = 'solid' | 'double' | 'dotted' | 'dashed' | 'wavy';
type TextIndent = '0' | 'px' | '0.5' | '1' | '1.5' | '2' | '2.5' | '3' | '3.5' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | '14' | '16' | '20' | '24';
type FlexDisplay = 'none' | 'flex' | 'inline-flex';
type FlexDirection = 'column' | 'row' | 'row-reverse' | 'column-reverse';
type FlexWrap = 'wrap' | 'nowrap' | 'wrap-reverse';
type FlexGrow = string | number;
type FlexShrink = string | number;
type GridDisplay = 'none' | 'grid' | 'inline-grid';
type GridAutoFlow = 'row' | 'column' | 'dense' | 'row-dense' | 'column-dense';
type GridColumns = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'none' | 'subgrid';
type GridRows = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'none' | 'subgrid';
type GridTemplateAreas = string;
type JustifyContent = 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'left' | 'right' | 'space-between' | 'space-around' | 'space-evenly' | 'stretch';
type JustifyItems = 'stretch' | 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'self-start' | 'self-end' | 'left' | 'right' | 'baseline';
type JustifySelf = 'center' | 'start' | 'end' | 'self-start' | 'self-end' | 'flex-start' | 'flex-end' | 'baseline' | 'stretch';
type AlignContent = 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'baseline' | 'space-between' | 'space-around' | 'space-evenly' | 'stretch';
type AlignItems = 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'self-start' | 'self-end' | 'stretch' | 'baseline';
type AlignSelf = 'center' | 'start' | 'end' | 'self-start' | 'self-end' | 'flex-start' | 'flex-end' | 'baseline' | 'stretch';
type ObjectFit = 'fill' | 'contain' | 'cover' | 'scale-down' | 'none';
type Opacity = '0' | '5' | '10' | '15' | '20' | '25' | '30' | '35' | '40' | '45' | '50' | '55' | '60' | '65' | '70' | '75' | '80' | '85' | '90' | '95' | '100';
type PointerEvents = 'none' | 'auto';
type SizingSpecial = 'auto' | 'full' | 'min' | 'max' | 'fit';
type WidthViewport = 'screen' | 'svw' | 'lvw' | 'dvw';
type HeightViewport = 'screen' | 'svh' | 'lvh' | 'dvh';
type Fraction = '1/2' | '1/3' | '2/3' | '1/4' | '2/4' | '3/4' | '1/5' | '2/5' | '3/5' | '4/5' | '1/6' | '2/6' | '3/6' | '4/6' | '5/6' | '1/12' | '2/12' | '3/12' | '4/12' | '5/12' | '6/12' | '7/12' | '8/12' | '9/12' | '10/12' | '11/12';
type Width = Spacing | Fraction | SizingSpecial | WidthViewport;
type Height = Spacing | Fraction | SizingSpecial | HeightViewport;
type MaxWidthSpecial = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | 'full' | 'min' | 'max' | 'fit' | 'prose' | 'screen-sm' | 'screen-md' | 'screen-lg' | 'screen-xl' | 'screen-2xl';
type MinWidth = Spacing | Fraction | SizingSpecial | WidthViewport;
type MaxWidth = Spacing | Fraction | MaxWidthSpecial | WidthViewport;
type MinHeight = Spacing | Fraction | SizingSpecial | HeightViewport;
type MaxHeight = Spacing | Fraction | SizingSpecial | HeightViewport;
interface StateStyles {
    color?: FontColor;
    backgroundColor?: BackgroundColor;
    borderColor?: BorderColor;
    opacity?: Opacity;
}

interface TextProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
    color?: FontColor;
    size?: Responsive$1<FontSize>;
    weight?: Responsive$1<FontWeight>;
    align?: Responsive$1<TextAlign>;
    spacing?: Responsive$1<LetterSpacing>;
    lineHeight?: Responsive$1<LineHeight>;
    wrap?: Responsive$1<TextWrap>;
    whitespace?: Responsive$1<Whitespace>;
    wordBreak?: Responsive$1<WordBreak>;
    transform?: Responsive$1<TextTransform>;
    indent?: Responsive$1<TextIndent>;
    verticalAlign?: Responsive$1<VerticalAlign>;
    truncate?: Responsive$1<boolean>;
    italic?: Responsive$1<boolean>;
    underline?: Responsive$1<boolean>;
    strikethrough?: Responsive$1<boolean>;
    decorationStyle?: Responsive$1<TextDecorationStyle>;
    decorationColor?: FontColor;
    as?: 'span' | 'div' | 'label' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'code' | 'blockquote';
    render?: RenderProp<TextRenderProps>;
}
interface TextRenderProps {
    className: string;
    children?: ReactNode;
    [key: string]: unknown;
}
declare function Text({ color, size, weight, align, spacing, lineHeight, wrap, whitespace, wordBreak, transform, indent, verticalAlign, truncate, italic, underline, strikethrough, decorationStyle, decorationColor, as, render, className, children, ...props }: TextProps): react.ReactElement<unknown, string | react.JSXElementConstructor<any>>;

interface BlockquoteProps extends Omit<TextProps, 'as'> {
    children?: ReactNode;
}
declare function Blockquote({ className, children, ...props }: BlockquoteProps): react_jsx_runtime.JSX.Element;

interface BoxProps extends Omit<HTMLAttributes<HTMLElement>, 'color'> {
    display?: Responsive$1<Display>;
    color?: FontColor;
    backgroundColor?: BackgroundColor;
    border?: Responsive$1<Border>;
    borderWidth?: Responsive$1<BorderWidth>;
    borderColor?: BorderColor;
    borderRadius?: Responsive$1<BorderRadius>;
    shadow?: Responsive$1<BoxShadow>;
    padding?: Responsive$1<Padding>;
    paddingX?: Responsive$1<Padding>;
    paddingY?: Responsive$1<Padding>;
    paddingTop?: Responsive$1<Padding>;
    paddingRight?: Responsive$1<Padding>;
    paddingBottom?: Responsive$1<Padding>;
    paddingLeft?: Responsive$1<Padding>;
    margin?: Responsive$1<Margin>;
    marginX?: Responsive$1<Margin>;
    marginY?: Responsive$1<Margin>;
    marginTop?: Responsive$1<Margin>;
    marginRight?: Responsive$1<Margin>;
    marginBottom?: Responsive$1<Margin>;
    marginLeft?: Responsive$1<Margin>;
    spaceX?: Responsive$1<Spacing>;
    spaceY?: Responsive$1<Spacing>;
    width?: Responsive$1<Width | string>;
    minWidth?: Responsive$1<MinWidth | string>;
    maxWidth?: Responsive$1<MaxWidth | string>;
    height?: Responsive$1<Height | string>;
    minHeight?: Responsive$1<MinHeight | string>;
    maxHeight?: Responsive$1<MaxHeight | string>;
    position?: Responsive$1<Position>;
    textAlign?: Responsive$1<TextAlign>;
    top?: string;
    right?: string;
    bottom?: string;
    left?: string;
    overflow?: Responsive$1<Overflow>;
    overflowX?: Responsive$1<Overflow>;
    overflowY?: Responsive$1<Overflow>;
    cursor?: Responsive$1<Cursor>;
    opacity?: Responsive$1<Opacity>;
    pointerEvents?: Responsive$1<PointerEvents>;
    alignContent?: Responsive$1<AlignContent>;
    alignItems?: Responsive$1<AlignItems>;
    alignSelf?: Responsive$1<AlignSelf>;
    justifyContent?: Responsive$1<JustifyContent>;
    justifyItems?: Responsive$1<JustifyItems>;
    justifySelf?: Responsive$1<JustifySelf>;
    flexBasis?: string;
    flexGrow?: FlexGrow;
    flexShrink?: FlexShrink;
    fill?: boolean;
    gridArea?: string;
    gridRow?: string;
    gridColumn?: string;
    order?: number;
    zIndex?: number;
    theme?: string;
    hover?: StateStyles;
    focus?: StateStyles;
    active?: StateStyles;
    as?: string;
    render?: RenderProp<BoxRenderProps>;
}
interface BoxRenderProps {
    className?: string;
    style?: CSSProperties;
    children?: ReactNode;
    [key: string]: unknown;
}
declare const Box: react.ForwardRefExoticComponent<BoxProps & react.RefAttributes<HTMLElement>>;

interface BreadcrumbListProps extends HTMLAttributes<HTMLOListElement> {
}
declare function BreadcrumbList({ className, ...props }: BreadcrumbListProps): react_jsx_runtime.JSX.Element;
interface BreadcrumbItemProps extends LiHTMLAttributes<HTMLLIElement> {
}
declare function BreadcrumbItem({ className, ...props }: BreadcrumbItemProps): react_jsx_runtime.JSX.Element;
interface BreadcrumbLinkRenderProps {
    className: string;
    children?: ReactNode;
    [key: string]: unknown;
}
interface BreadcrumbLinkProps extends ComponentProps<'a'> {
    render?: RenderProp<BreadcrumbLinkRenderProps>;
}
declare function BreadcrumbLink({ className, render, children, ...props }: BreadcrumbLinkProps): react.ReactElement<unknown, string | react.JSXElementConstructor<any>>;
interface BreadcrumbPageProps extends HTMLAttributes<HTMLSpanElement> {
}
declare function BreadcrumbPage({ className, ...props }: BreadcrumbPageProps): react_jsx_runtime.JSX.Element;
interface BreadcrumbSeparatorProps extends LiHTMLAttributes<HTMLLIElement> {
}
declare function BreadcrumbSeparator({ children, className, ...props }: BreadcrumbSeparatorProps): react_jsx_runtime.JSX.Element;
interface BreadcrumbEllipsisProps extends HTMLAttributes<HTMLSpanElement> {
}
declare function BreadcrumbEllipsis({ className, ...props }: BreadcrumbEllipsisProps): react_jsx_runtime.JSX.Element;
interface BreadcrumbsProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    isDisabled?: boolean;
    children?: ReactNode;
    /** Content rendered between items. Defaults to a chevron. */
    separator?: ReactNode;
}
interface BreadcrumbProps extends LiHTMLAttributes<HTMLLIElement> {
    isDisabled?: boolean;
}
/**
 * Convenience wrapper that renders a `<nav>` + `BreadcrumbList` and inserts a
 * `BreadcrumbSeparator` between each child instead of inside of them.
 */
declare function Breadcrumbs({ children, className, isDisabled, separator, ...props }: BreadcrumbsProps): react_jsx_runtime.JSX.Element;
declare function Breadcrumb({ children, className, isDisabled, ...props }: BreadcrumbProps): react_jsx_runtime.JSX.Element;

interface ButtonProps extends Omit<ButtonProps$1, 'className' | 'render'>, ButtonVariants {
    /**
     * Replace the rendered element. Accepts a React element to compose with, or a
     * function `(props, state) => ReactElement` following the Base UI contract.
     */
    render?: RenderProp<ButtonRenderProps, ButtonRenderState>;
    /** Render as a link. Ignored when a custom `render` is supplied. */
    href?: string;
    target?: string;
    rel?: string;
    children?: ReactNode;
    className?: string;
    isDisabled?: boolean;
    onPress?: (event: MouseEvent<HTMLElement>) => void;
    /**
     * When `true`, the button does not receive focus when pressed with a pointer
     * (the `mousedown` default is prevented).
     *
     * Defaults to `false` to match native/shadcn behavior — buttons are focused on
     * press. Opt in when the button opens an overlay that manages focus itself.
     *
     * @default false
     */
    preventFocusOnPress?: boolean;
}
interface ButtonRenderProps {
    className: string;
    children: ReactNode;
    [key: string]: unknown;
}
interface ButtonRenderState {
    disabled: boolean;
    [key: string]: unknown;
}
declare function Button({ variant, size, render: renderProp, href, target, rel, preventFocusOnPress, nativeButton, isDisabled, disabled, onPress, onClick, onMouseDown, className, children, ...props }: ButtonProps): react_jsx_runtime.JSX.Element;

interface SeparatorProps extends Separator$1.Props {
    orientation?: 'horizontal' | 'vertical';
}
declare function Separator({ orientation, className, ...props }: SeparatorProps): react_jsx_runtime.JSX.Element;

type ButtonGroupOrientation = 'horizontal' | 'vertical';
interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
    orientation?: ButtonGroupOrientation;
}
declare function ButtonGroup({ className, orientation, ...props }: ButtonGroupProps): react_jsx_runtime.JSX.Element;
interface ButtonGroupTextProps extends HTMLAttributes<HTMLDivElement> {
    render?: RenderProp<ButtonGroupTextRenderProps>;
}
interface ButtonGroupTextRenderProps {
    className: string;
    children?: ReactNode;
    'data-slot': 'button-group-text';
    [key: string]: unknown;
}
declare function ButtonGroupText({ className, render, children, ...props }: ButtonGroupTextProps): react.ReactElement<unknown, string | react.JSXElementConstructor<any>>;
interface ButtonGroupSeparatorProps extends SeparatorProps {
}
declare function ButtonGroupSeparator({ className, orientation, ...props }: ButtonGroupSeparatorProps): react_jsx_runtime.JSX.Element;

type CalendarSelection = Date | Date[] | DateRange | undefined;
type CalendarProps = Omit<ComponentProps<typeof DayPicker>, 'mode' | 'selected' | 'defaultMonth' | 'onSelect' | 'disabled'> & {
    /** Selection mode. Defaults to `single`. */
    mode?: 'single' | 'multiple' | 'range';
    /** Base UI/react-day-picker style selection. Use with `mode`. */
    selected?: CalendarSelection;
    onSelect?: (selected: CalendarSelection) => void;
    /** Compat prop for `mode="single"`. */
    value?: Date;
    minValue?: Date;
    maxValue?: Date;
    defaultValue?: Date;
    /** Compat prop for `mode="single"`. Receives `undefined` when the date is deselected. */
    onChange?: (date: Date | undefined) => void;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    captionLayout?: ComponentProps<typeof DayPicker>['captionLayout'];
    showOutsideDays?: boolean;
    buttonVariant?: ButtonVariants['variant'];
};
declare function Calendar({ className, classNames, value, minValue, maxValue, defaultValue, mode, selected, onSelect, onChange, isDisabled, isReadOnly, showOutsideDays, captionLayout, buttonVariant, components, ...props }: CalendarProps): react_jsx_runtime.JSX.Element;
declare function CalendarDayButton({ className, day, modifiers, buttonVariant, ...props }: ComponentProps<typeof DayButton> & {
    buttonVariant?: ButtonVariants['variant'];
}): react_jsx_runtime.JSX.Element;

type EmblaOptions = NonNullable<Parameters<typeof useEmblaCarousel>[0]>;
type CarouselApi = ReturnType<typeof useEmblaCarousel>[1];
type CarouselOrientation = 'horizontal' | 'vertical';
interface CarouselContextValue {
    carouselRef: ReturnType<typeof useEmblaCarousel>[0];
    api: CarouselApi;
    orientation: CarouselOrientation;
    scrollPrev: () => void;
    scrollNext: () => void;
    scrollTo: (index: number) => void;
    canScrollPrev: boolean;
    canScrollNext: boolean;
    selectedIndex: number;
    slideCount: number;
}
declare function useCarousel(): CarouselContextValue;
interface CarouselProps extends HTMLAttributes<HTMLDivElement> {
    orientation?: CarouselOrientation;
    loop?: boolean;
    /** Render the built-in previous/next controls. */
    showArrows?: boolean;
    /** Render the built-in pagination dots. */
    showDots?: boolean;
    opts?: EmblaOptions;
    setApi?: (api: CarouselApi) => void;
    onIndexChange?: (index: number) => void;
}
declare function Carousel({ orientation, loop, showArrows, showDots, opts, setApi, onIndexChange, className, children, ...props }: CarouselProps): react_jsx_runtime.JSX.Element;
interface CarouselContentProps extends HTMLAttributes<HTMLDivElement> {
}
declare function CarouselContent({ className, children, ...props }: CarouselContentProps): react_jsx_runtime.JSX.Element;
interface CarouselItemProps extends HTMLAttributes<HTMLDivElement> {
}
declare function CarouselItem({ className, children, ...props }: CarouselItemProps): react_jsx_runtime.JSX.Element;
interface CarouselArrowProps extends Omit<ButtonProps, 'size'> {
}
declare function CarouselPrevious({ className, variant, children, ...props }: CarouselArrowProps): react_jsx_runtime.JSX.Element;
declare function CarouselNext({ className, variant, children, ...props }: CarouselArrowProps): react_jsx_runtime.JSX.Element;
interface CarouselDotsProps extends HTMLAttributes<HTMLDivElement> {
}
declare function CarouselDots({ className, ...props }: CarouselDotsProps): react_jsx_runtime.JSX.Element | null;

interface CheckboxProps extends Omit<CheckboxRoot.Props, 'checked' | 'defaultChecked' | 'disabled' | 'indeterminate' | 'onCheckedChange' | 'value'> {
    children?: ReactNode;
    label?: string;
    /** Hide the visible label and expose it as `aria-label` instead. */
    hideLabel?: boolean;
    value?: string | boolean;
    isSelected?: boolean;
    checked?: boolean;
    defaultSelected?: boolean;
    defaultChecked?: boolean;
    isDisabled?: boolean;
    disabled?: boolean;
    isIndeterminate?: boolean;
    indeterminate?: boolean;
    onChange?: (selected: boolean) => void;
    onCheckedChange?: (checked: boolean) => void;
}
declare function Checkbox({ id, label, hideLabel, className, children, isSelected, checked: checkedProp, defaultSelected, defaultChecked, isDisabled, disabled, isIndeterminate, indeterminate, onChange, onCheckedChange, value, ...props }: CheckboxProps): react_jsx_runtime.JSX.Element;

interface CheckboxGroupProps extends Omit<CheckboxGroup$1.Props, 'disabled' | 'onValueChange' | 'onChange'> {
    className?: string;
    label?: string;
    isDisabled?: boolean;
    orientation?: 'vertical' | 'horizontal';
    onChange?: (value: string[]) => void;
    children?: ReactNode;
}
declare function CheckboxGroup({ id, label, isDisabled, orientation, onChange, className, children, ...props }: CheckboxGroupProps): react_jsx_runtime.JSX.Element;

interface CodeProps extends Omit<TextProps, 'as'> {
    children?: ReactNode;
}
declare function Code({ className, children, size, ...props }: CodeProps): react_jsx_runtime.JSX.Element;

interface CollapsibleProps extends Omit<Collapsible$1.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange' | 'disabled'> {
    isExpanded?: boolean;
    defaultExpanded?: boolean;
    isDisabled?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    children?: ReactNode;
}
declare function Collapsible({ isExpanded, defaultExpanded, isDisabled, onExpandedChange, className, children, ...props }: CollapsibleProps): react_jsx_runtime.JSX.Element;
interface CollapsibleTriggerProps extends Collapsible$1.Trigger.Props {
    children?: ReactNode;
}
declare function CollapsibleTrigger({ className, children, ...props }: CollapsibleTriggerProps): react_jsx_runtime.JSX.Element;
interface CollapsiblePanelProps extends Collapsible$1.Panel.Props {
    children?: ReactNode;
}
declare function CollapsiblePanel({ className, children, ...props }: CollapsiblePanelProps): react_jsx_runtime.JSX.Element;

interface FlexboxProps extends Omit<BoxProps, 'display' | 'gap'> {
    display?: Responsive$1<FlexDisplay>;
    direction?: Responsive$1<FlexDirection>;
    wrap?: Responsive$1<FlexWrap>;
    justifyContent?: Responsive$1<JustifyContent>;
    justifyItems?: Responsive$1<JustifyItems>;
    alignContent?: AlignContent;
    alignItems?: AlignItems;
    gap?: Responsive$1<Gap>;
    gapX?: Responsive$1<Gap>;
    gapY?: Responsive$1<Gap>;
}
declare function Flexbox({ display, direction, wrap, justifyContent, justifyItems, alignContent, alignItems, gap, gapX, gapY, className, children, ...props }: FlexboxProps): react_jsx_runtime.JSX.Element;

interface ColumnProps extends FlexboxProps {
    children?: ReactNode;
    reverse?: boolean;
}
declare function Column({ reverse, children, ...props }: ColumnProps): react_jsx_runtime.JSX.Element;

type Selection = Set<Key> | 'all';
type PressEvent = MouseEvent<HTMLElement>;
declare function toSelection(value?: Iterable<Key> | 'all'): Selection;
declare function selectionToStrings(value: Selection): string[];

type ListKind = 'native' | 'select' | 'combobox';
declare function ListPrimitiveProvider({ kind, children, }: {
    kind: Exclude<ListKind, 'native'>;
    children: ReactNode;
}): react_jsx_runtime.JSX.Element;
interface ListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    children?: ReactNode;
    highlightColor?: string;
    showCheckmark?: boolean;
    isFullscreen?: boolean;
    label?: string;
    value?: string[];
    onChange?: (value: string[]) => void;
    selectionMode?: 'none' | 'single' | 'multiple';
    selectedKeys?: Iterable<Key>;
    defaultSelectedKeys?: Iterable<Key>;
    onSelectionChange?: (value: Selection) => void;
    renderEmptyState?: (props: object) => ReactNode;
}
declare function List({ id, highlightColor, isFullscreen, label, value, onChange, className, selectedKeys, defaultSelectedKeys, onSelectionChange, selectionMode, style, children, renderEmptyState, ...props }: ListProps): react_jsx_runtime.JSX.Element;
interface ListItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'id'> {
    children?: ReactNode;
    id?: string | number;
    value?: string | number;
    showCheckmark?: boolean;
    isDisabled?: boolean;
    textValue?: string;
}
declare function ListItem({ id, value, children, className, showCheckmark, isDisabled, onClick, ...props }: ListItemProps): react_jsx_runtime.JSX.Element;
interface ListSeparatorProps extends Select$1.Separator.Props {
}
declare function ListSeparator({ className, ...props }: ListSeparatorProps): react_jsx_runtime.JSX.Element;
interface ListSectionProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
    title?: string;
}
declare function ListSection({ title, className, children, ...props }: ListSectionProps): react_jsx_runtime.JSX.Element;

interface ComboBoxItem {
    label: ReactNode;
    value: string;
    element?: ReactElement<ListItemProps>;
}
/** Base UI receives the item objects directly, so values may be an item or its string value. */
type ComboBoxValue = string | ComboBoxItem;
interface ComboBoxProps extends Omit<Combobox.Root.Props<string>, 'children' | 'items' | 'disabled' | 'onValueChange' | 'itemToStringLabel' | 'itemToStringValue' | 'isItemEqualToValue' | 'filter' | 'onItemHighlighted'> {
    children?: ReactNode;
    items?: ReadonlyArray<string | {
        label: ReactNode;
        value: string;
    }>;
    label?: string;
    placeholder?: string;
    /** Compat alias for the Base UI `disabled` prop. */
    isDisabled?: boolean;
    disabled?: boolean;
    /** Shows a clear button (`Combobox.Clear`) while the input has a value. */
    showClear?: boolean;
    showIcon?: boolean;
    maxHeight?: string | number;
    'aria-invalid'?: boolean | 'true' | 'false';
    onChange?: (value: string | null) => void;
    onValueChange?: Combobox.Root.Props<string>['onValueChange'];
    itemToStringLabel?: (item: ComboBoxValue) => string;
    itemToStringValue?: (item: ComboBoxValue) => string;
    /** Items are passed to Base UI as `{ label, value }` objects, so the filter receives them. */
    filter?: ((item: ComboBoxValue, query: string, itemToString?: (item: ComboBoxValue) => string) => boolean) | null;
    onItemHighlighted?: (highlightedValue: ComboBoxValue | undefined, eventDetails: Parameters<NonNullable<Combobox.Root.Props<ComboBoxValue>['onItemHighlighted']>>[1]) => void;
    /** Content shown when no items match the current filter. */
    emptyState?: ReactNode;
    /** @deprecated Use `emptyState` instead. */
    renderEmptyState?: (props: object) => ReactNode;
    inputProps?: Combobox.Input.Props;
    listProps?: ListProps;
    popoverProps?: Combobox.Positioner.Props;
    className?: string;
}
declare function ComboBox({ id, className, label, placeholder, isDisabled, disabled, showClear, showIcon, maxHeight, onChange, onValueChange, emptyState, renderEmptyState, inputProps, listProps, popoverProps, children, items, itemToStringLabel, itemToStringValue, 'aria-invalid': ariaInvalid, ...props }: ComboBoxProps): react_jsx_runtime.JSX.Element;

interface CommandProps extends ComponentProps<typeof Command$1> {
}
declare function Command({ className, children, ...props }: CommandProps): react_jsx_runtime.JSX.Element;
interface CommandInputProps extends ComponentProps<typeof Command$1.Input> {
}
declare function CommandInput({ className, ...props }: CommandInputProps): react_jsx_runtime.JSX.Element;
interface CommandListProps extends ComponentProps<typeof Command$1.List> {
    /** When set, the list is wrapped in a `ScrollArea` capped at this height. */
    maxHeight?: string | number;
}
declare function CommandList({ maxHeight, className, ...props }: CommandListProps): react_jsx_runtime.JSX.Element;
interface CommandEmptyProps extends ComponentProps<typeof Command$1.Empty> {
}
declare function CommandEmpty({ className, ...props }: CommandEmptyProps): react_jsx_runtime.JSX.Element;
interface CommandGroupProps extends ComponentProps<typeof Command$1.Group> {
}
declare function CommandGroup({ className, ...props }: CommandGroupProps): react_jsx_runtime.JSX.Element;
interface CommandItemProps extends ComponentProps<typeof Command$1.Item> {
    icon?: ReactNode;
    /** Compat alias for the native `disabled` prop. */
    isDisabled?: boolean;
}
declare function CommandItem({ icon, isDisabled, disabled, className, children, ...props }: CommandItemProps): react_jsx_runtime.JSX.Element;
interface CommandSeparatorProps extends ComponentProps<typeof Command$1.Separator> {
}
declare function CommandSeparator({ className, ...props }: CommandSeparatorProps): react_jsx_runtime.JSX.Element;
interface CommandShortcutProps extends HTMLAttributes<HTMLSpanElement> {
}
declare function CommandShortcut({ className, ...props }: CommandShortcutProps): react_jsx_runtime.JSX.Element;
interface CommandDialogProps extends Omit<CommandProps, 'title'> {
    /** Compat alias for `open`. */
    isOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    title?: ReactNode;
    description?: ReactNode;
}
declare function CommandDialog({ isOpen, open, onOpenChange, title, description, children, ...props }: CommandDialogProps): react_jsx_runtime.JSX.Element;

interface ConfirmationDialogProps extends AlertDialogProps {
    value: string;
    confirmMessage?: ReactNode;
}
declare function ConfirmationDialog({ value, confirmMessage, className, children, ...props }: ConfirmationDialogProps): react_jsx_runtime.JSX.Element;

interface ContainerProps extends BoxProps {
    children?: ReactNode;
    isFluid?: boolean;
    isCentered?: boolean;
}
declare function Container({ isCentered, isFluid, className, children, ...props }: ContainerProps): react_jsx_runtime.JSX.Element;

type MenuSelectionMode = 'none' | 'single' | 'multiple';
type MenuVariant = 'default' | 'plain';
/**
 * Lets a container (such as `Navbar`) opt nested menus out of the standalone popup surface
 * instead of un-styling them with descendant selectors.
 */
declare const MenuVariantContext: react.Context<MenuVariant | null>;
interface MenuProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
    selectionMode?: MenuSelectionMode;
    selectedKeys?: Iterable<Key>;
    defaultSelectedKeys?: Iterable<Key>;
    onSelectionChange?: (keys: Selection) => void;
    /** `plain` drops the popup surface (border, shadow, background) for embedding in another popup. */
    variant?: MenuVariant;
}
declare function Menu({ className, children, selectionMode, selectedKeys, defaultSelectedKeys, onSelectionChange, variant, ...props }: MenuProps): react_jsx_runtime.JSX.Element;
interface MenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'id'> {
    id?: string | number;
    value?: string;
    icon?: ReactNode;
    label?: string;
    /** Shows the selected indicator. Defaults to `true` when the menu has a selection mode. */
    showChecked?: boolean;
    showSubMenuIcon?: boolean;
    isDisabled?: boolean;
    /** Whether picking the item closes the menu. Defaults to `false` for multiple selection. */
    closeOnSelect?: boolean;
    onAction?: (key: Key) => void;
}
declare function MenuItem({ id, value, icon, label, showChecked, showSubMenuIcon, isDisabled, closeOnSelect, onAction, children, className, onClick, ...props }: MenuItemProps): react_jsx_runtime.JSX.Element;
interface MenuSeparatorProps extends Menu$1.Separator.Props {
}
declare function MenuSeparator({ className, ...props }: MenuSeparatorProps): react_jsx_runtime.JSX.Element;
interface MenuShortcutProps extends HTMLAttributes<HTMLSpanElement> {
}
declare function MenuShortcut({ className, ...props }: MenuShortcutProps): react_jsx_runtime.JSX.Element;
interface MenuSectionProps extends HTMLAttributes<HTMLDivElement> {
    title?: string;
    maxHeight?: number;
}
declare function MenuSection({ title, maxHeight, className, style, children, ...props }: MenuSectionProps): react_jsx_runtime.JSX.Element;
interface SubmenuTriggerProps {
    children?: ReactNode;
}
declare function SubMenuTrigger({ children }: SubmenuTriggerProps): react_jsx_runtime.JSX.Element;

interface ContextMenuProps extends Omit<ContextMenu$1.Root.Props, 'children' | 'onOpenChange'> {
    children: ReactNode;
    isOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
declare function ContextMenu({ children, isOpen, open, onOpenChange, ...props }: ContextMenuProps): react_jsx_runtime.JSX.Element;
/** Explicit, shadcn-style parts. */
interface ContextMenuTriggerProps extends ContextMenu$1.Trigger.Props {
}
declare function ContextMenuTrigger({ className, ...props }: ContextMenuTriggerProps): react_jsx_runtime.JSX.Element;
declare const ContextMenuRoot: typeof ContextMenu$1.Root;
type ContextMenuRootProps = ContextMenu$1.Root.Props;
interface ContextMenuContentProps extends MenuProps {
}
/** The context menu popup. Selects the context-menu primitives regardless of how it is composed. */
declare function ContextMenuContent(props: ContextMenuContentProps): react_jsx_runtime.JSX.Element;

interface CopyButtonProps extends Omit<ButtonProps, 'children' | 'onClick' | 'onPress' | 'size' | 'type' | 'value' | 'variant'> {
    value?: string | (() => string);
    timeout?: number;
}
declare function CopyButton({ value, timeout, className, ...props }: CopyButtonProps): react_jsx_runtime.JSX.Element;

interface GridProps extends Omit<BoxProps, 'display'> {
    display?: Responsive$1<GridDisplay>;
    justifyContent?: Responsive$1<JustifyContent>;
    justifyItems?: Responsive$1<JustifyItems>;
    alignContent?: AlignContent;
    alignItems?: AlignItems;
    gap?: Responsive$1<Gap>;
    gapX?: Responsive$1<Gap>;
    gapY?: Responsive$1<Gap>;
    autoFlow?: Responsive$1<GridAutoFlow>;
    rows?: Responsive$1<GridRows | string>;
    columns?: Responsive$1<GridColumns | string>;
    areas?: GridTemplateAreas;
}
declare function Grid({ display, justifyContent, justifyItems, alignContent, alignItems, gap, gapX, gapY, autoFlow, rows, columns, areas, className, style, children, ...props }: GridProps): react_jsx_runtime.JSX.Element;

interface DataCardProps extends GridProps {
    data?: {
        label: ReactNode;
        value: any;
    }[];
    labelWidth?: string;
}
declare function DataCard({ data, labelWidth, ...props }: DataCardProps): react_jsx_runtime.JSX.Element;

type TableSelectionMode = 'none' | 'single' | 'multiple';

interface TableProps extends TableHTMLAttributes<HTMLTableElement> {
    selectionMode?: TableSelectionMode;
    selectedKeys?: Iterable<string>;
    defaultSelectedKeys?: Iterable<string>;
    onSelectionChange?: (keys: Set<string>) => void;
}
interface TableColumnProps extends Omit<ThHTMLAttributes<HTMLTableCellElement>, 'align'> {
    align?: 'start' | 'center' | 'end';
    isRowHeader?: boolean;
}
interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'align'> {
    align?: 'start' | 'center' | 'end';
}
interface TableRowProps extends HTMLAttributes<HTMLTableRowElement> {
    id?: string;
}
interface TableContainerProps extends HTMLAttributes<HTMLDivElement> {
}
/** Scroll container for a `Table`. */
declare function TableContainer({ className, ...props }: TableContainerProps): react_jsx_runtime.JSX.Element;
declare function Table({ children, className, selectionMode, selectedKeys: controlledSelectedKeys, defaultSelectedKeys, onSelectionChange, ...props }: TableProps): react_jsx_runtime.JSX.Element;
interface TableHeaderComponentProps extends HTMLAttributes<HTMLTableSectionElement> {
    style?: CSSProperties;
}
declare function TableHeader({ children, className, style, ...props }: TableHeaderComponentProps): react_jsx_runtime.JSX.Element;
declare function TableBody({ children, className, ...props }: HTMLAttributes<HTMLTableSectionElement>): react_jsx_runtime.JSX.Element;
interface TableFooterProps extends HTMLAttributes<HTMLTableSectionElement> {
    style?: CSSProperties;
}
declare function TableFooter({ children, className, style, ...props }: TableFooterProps): react_jsx_runtime.JSX.Element;
interface TableCaptionProps extends HTMLAttributes<HTMLTableCaptionElement> {
}
declare function TableCaption({ className, ...props }: TableCaptionProps): react_jsx_runtime.JSX.Element;
declare function TableRow({ children, className, style, id, ...props }: TableRowProps): react_jsx_runtime.JSX.Element;
declare function TableColumn({ children, className, align, isRowHeader: _isRowHeader, ...props }: TableColumnProps): react_jsx_runtime.JSX.Element;
/** Alias of `TableColumn` matching the shadcn naming. */
declare const TableHead: typeof TableColumn;
declare function TableCell({ children, className, align, ...props }: TableCellProps): react_jsx_runtime.JSX.Element;
interface TableSelectionCheckboxProps extends Omit<CheckboxProps, 'isSelected' | 'isIndeterminate' | 'defaultSelected'> {
    children?: ReactNode;
}
/**
 * A `Checkbox` wired up to the enclosing `Table` selection state. Renders the
 * "select all" checkbox inside a `TableHeader` and a row checkbox inside a
 * `TableRow`.
 */
declare function TableSelectionCheckbox({ isDisabled, onChange, ...props }: TableSelectionCheckboxProps): react_jsx_runtime.JSX.Element | null;

interface DataTableProps extends TableProps {
    data?: any[];
    displayMode?: 'table' | 'cards';
}
declare function DataTable({ data, displayMode, className, children, ...props }: DataTableProps): react_jsx_runtime.JSX.Element;
interface DataColumnProps extends Omit<HTMLAttributes<any>, 'children'> {
    id: string;
    label?: ReactNode;
    align?: 'start' | 'center' | 'end';
    width?: string;
    as?: string;
    hidden?: boolean;
    children?: ReactNode | ((row: any, index: number) => void);
}
declare function DataColumn(_props: DataColumnProps): null;

interface DatePickerProps {
    id?: string;
    value?: Date;
    defaultValue?: Date;
    minValue?: Date;
    maxValue?: Date;
    label?: string;
    placeholder?: string;
    locale?: string;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    formatOptions?: Intl.DateTimeFormatOptions;
    /** Receives `undefined` when the selected date is cleared. */
    onChange?: (date: Date | undefined) => void;
    triggerProps?: ButtonHTMLAttributes<HTMLButtonElement>;
    /** @deprecated Use `triggerProps` instead. */
    buttonProps?: ButtonHTMLAttributes<HTMLButtonElement>;
    calendarProps?: Partial<CalendarProps>;
    className?: string;
}
declare function DatePicker({ id, value, defaultValue, minValue, maxValue, label, placeholder, locale, isDisabled, isReadOnly, isOpen, defaultOpen, onOpenChange, formatOptions, onChange, triggerProps, buttonProps, calendarProps, className, }: DatePickerProps): react_jsx_runtime.JSX.Element;

interface DotsProps extends HTMLAttributes<HTMLDivElement> {
    size?: 'sm' | 'md' | 'lg';
}
declare function Dots({ size, className, color: _color, ...props }: DotsProps): react_jsx_runtime.JSX.Element;

type DrawerProps = Drawer$1.Root.Props;
declare function Drawer({ modal, ...props }: DrawerProps): react_jsx_runtime.JSX.Element;
declare const DrawerTrigger: Drawer$1.Trigger;
type DrawerTriggerProps = Drawer$1.Trigger.Props;
declare const DrawerClose: Drawer$1.Close;
type DrawerCloseProps = Drawer$1.Close.Props;
interface DrawerTitleProps extends Drawer$1.Title.Props {
}
declare function DrawerTitle({ className, ...props }: DrawerTitleProps): react_jsx_runtime.JSX.Element;
interface DrawerDescriptionProps extends Drawer$1.Description.Props {
}
declare function DrawerDescription({ className, ...props }: DrawerDescriptionProps): react_jsx_runtime.JSX.Element;
interface DrawerHeaderProps extends HTMLAttributes<HTMLDivElement> {
}
declare function DrawerHeader({ className, ...props }: DrawerHeaderProps): react_jsx_runtime.JSX.Element;
interface DrawerFooterProps extends HTMLAttributes<HTMLDivElement> {
}
declare function DrawerFooter({ className, ...props }: DrawerFooterProps): react_jsx_runtime.JSX.Element;
interface DrawerContentProps extends Drawer$1.Popup.Props {
    portalProps?: Drawer$1.Portal.Props;
}
declare const DrawerContent: react.ForwardRefExoticComponent<Omit<DrawerContentProps, "ref"> & react.RefAttributes<HTMLDivElement>>;

declare const Empty: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
declare const EmptyHeader: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
interface EmptyMediaProps extends HTMLAttributes<HTMLDivElement>, EmptyMediaVariants {
}
declare const EmptyMedia: react.ForwardRefExoticComponent<EmptyMediaProps & react.RefAttributes<HTMLDivElement>>;
declare const EmptyTitle: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
declare const EmptyDescription: react.ForwardRefExoticComponent<HTMLAttributes<HTMLParagraphElement> & react.RefAttributes<HTMLParagraphElement>>;
declare const EmptyContent: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;

type FieldOrientation = 'vertical' | 'horizontal' | 'responsive';
interface FieldProps extends Field$1.Root.Props {
    orientation?: FieldOrientation;
}
declare const Field: react.ForwardRefExoticComponent<Omit<FieldProps, "ref"> & react.RefAttributes<HTMLDivElement>>;
interface FieldLabelProps extends Field$1.Label.Props {
}
declare const FieldLabel: react.ForwardRefExoticComponent<Omit<FieldLabelProps, "ref"> & react.RefAttributes<HTMLLabelElement>>;
interface FieldControlProps extends Field$1.Control.Props {
}
declare const FieldControl: react.ForwardRefExoticComponent<Omit<FieldControlProps, "ref"> & react.RefAttributes<HTMLInputElement>>;
interface FieldDescriptionProps extends Field$1.Description.Props {
}
declare const FieldDescription: react.ForwardRefExoticComponent<Omit<FieldDescriptionProps, "ref"> & react.RefAttributes<HTMLParagraphElement>>;
interface FieldErrorProps extends Field$1.Error.Props {
}
declare const FieldError: react.ForwardRefExoticComponent<Omit<FieldErrorProps, "ref"> & react.RefAttributes<HTMLDivElement>>;
declare const FieldContent: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
declare const FieldTitle: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
declare const FieldGroup: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
declare const FieldSet: react.ForwardRefExoticComponent<FieldsetHTMLAttributes<HTMLFieldSetElement> & react.RefAttributes<HTMLFieldSetElement>>;
interface FieldLegendProps extends HTMLAttributes<HTMLLegendElement> {
    variant?: 'legend' | 'label';
}
declare const FieldLegend: react.ForwardRefExoticComponent<FieldLegendProps & react.RefAttributes<HTMLLegendElement>>;
interface FieldSeparatorProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
}
declare const FieldSeparator: react.ForwardRefExoticComponent<FieldSeparatorProps & react.RefAttributes<HTMLDivElement>>;

interface TooltipProps extends Omit<Tooltip$1.Positioner.Props, 'children' | 'className'> {
    children?: ReactNode;
    showArrow?: boolean;
    className?: string;
    /** Positioner class name. Merged with the internal layer/isolation classes. */
    positionerClassName?: string;
    placement?: Tooltip$1.Positioner.Props['side'];
}
declare function Tooltip({ children, className, positionerClassName, placement, side, sideOffset, showArrow, ...props }: TooltipProps): react_jsx_runtime.JSX.Element;
/** Explicit, shadcn-style alias for the positioned tooltip surface. */
declare const TooltipContent: typeof Tooltip;
type TooltipContentProps = TooltipProps;
interface TooltipBubbleProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
    showArrow?: boolean;
}
/** An unpositioned tooltip surface, used by `FloatingTooltip` and for custom positioning. */
declare const TooltipBubble: react.ForwardRefExoticComponent<TooltipBubbleProps & react.RefAttributes<HTMLDivElement>>;

interface FloatingTooltipProps extends TooltipBubbleProps {
    /** Set to `false` to detach the pointer listener without unmounting. Defaults to `true`. */
    isOpen?: boolean;
}
declare function FloatingTooltip({ className, style, children, isOpen, ...props }: FloatingTooltipProps): react_jsx_runtime.JSX.Element;

interface FormProps extends UseFormProps, Omit<HTMLAttributes<HTMLFormElement>, 'children'> {
    autoComplete?: string;
    onSubmit?: SubmitHandler<any>;
    error?: ReactNode | Error;
    preventSubmit?: boolean;
    children?: ReactNode | ((e: UseFormReturn) => ReactNode);
}
declare function Form({ autoComplete, onSubmit, error, preventSubmit, mode, disabled, reValidateMode, defaultValues, values, errors, resetOptions, resolver, context, shouldFocusError, shouldUnregister, shouldUseNativeValidation, progressive, criteriaMode, delayError, className, children, ...props }: FormProps): react_jsx_runtime.JSX.Element;

interface RowProps extends FlexboxProps {
    children?: ReactNode;
    reverse?: boolean;
}
declare function Row({ reverse, children, ...props }: RowProps): react_jsx_runtime.JSX.Element;

interface FormButtonsProps extends RowProps {
    children?: ReactNode;
    fill?: boolean;
}
declare function FormButtons({ fill, children, ...props }: FormButtonsProps): react_jsx_runtime.JSX.Element;

interface FormControllerProps extends Omit<ControllerProps, 'render'> {
    children: ({ field, fieldState, formState, }: {
        field: ControllerRenderProps<FieldValues, string>;
        fieldState: ControllerFieldState;
        formState: UseFormStateReturn<FieldValues>;
    }) => ReactElement;
}
declare function FormController({ children, ...props }: FormControllerProps): react_jsx_runtime.JSX.Element;

interface FormFieldProps extends HTMLAttributes<HTMLDivElement>, Partial<UseFormReturn> {
    name: string;
    description?: string;
    label?: string;
    rules?: RegisterOptions<FieldValues, string>;
    children: any;
}
declare function FormField({ id, name, description, label, rules, className, children, color: _color, ...props }: FormFieldProps): react_jsx_runtime.JSX.Element;

interface FormFieldArrayProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    name: string;
    description?: string;
    label?: string;
    rules?: RegisterOptions<FieldValues, string>;
    children: (props: any) => ReactNode;
}
declare function FormFieldArray({ id, name, description, label, rules, className, children, color: _color, ...props }: FormFieldArrayProps): react_jsx_runtime.JSX.Element;

interface FormResetButtonProps extends ButtonProps {
    children?: ReactNode;
    values?: FieldValues | {
        [p: string]: any;
    };
}
declare function FormResetButton({ values, children, onPress, onClick, ...props }: FormResetButtonProps): react_jsx_runtime.JSX.Element;

interface LoadingButtonProps extends ButtonProps {
    children?: ReactNode;
    isDisabled?: boolean;
    isLoading?: boolean;
    showText?: boolean;
}
declare function LoadingButton({ isLoading, isDisabled, showText, children, ...props }: LoadingButtonProps): react_jsx_runtime.JSX.Element;

interface FormSubmitButtonProps extends LoadingButtonProps {
    /**
     * Also disable the button while the form is pristine or invalid. Only useful with
     * `mode="onChange"` / `mode="all"`, since RHF's default `onSubmit` mode reports
     * `isValid: false` until the first submit attempt.
     */
    requireValid?: boolean;
}
declare function FormSubmitButton({ variant, isDisabled, isLoading, requireValid, children, ...props }: FormSubmitButtonProps): react_jsx_runtime.JSX.Element;

type HeadingElement = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
interface HeadingProps extends Omit<TextProps, 'as' | 'size'> {
    children?: ReactNode;
    size?: Responsive$1<HeadingSize>;
    as?: HeadingElement;
}
declare function Heading({ size, spacing, weight, as, className, children, ...props }: HeadingProps): react_jsx_runtime.JSX.Element;

interface HoverTriggerProps {
    /** Controlled open state. */
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    onHoverStart?: () => void;
    onHoverEnd?: () => void;
    /** Delay before opening on hover, in milliseconds. */
    delay?: number;
    /** Delay before closing once the pointer leaves, in milliseconds. */
    closeDelay?: number;
    className?: string;
    children: ReactNode;
}
/** @deprecated Use `HoverTriggerProps`. */
type HoverButtonProps = HoverTriggerProps;
declare function HoverTrigger({ isOpen, defaultOpen, onOpenChange, onHoverStart, onHoverEnd, delay, closeDelay, className, children, }: HoverTriggerProps): react_jsx_runtime.JSX.Element;

declare const breakpoints: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
    '2xl': number;
};
type BreakpointKey = 'base' | keyof typeof breakpoints;
declare function useBreakpoint(): BreakpointKey | null;

declare function useDebounce(value: string, delay: number): string;

type Theme = 'light' | 'dark';
type Palette = 'neutral' | 'slate' | 'gray' | 'zinc' | 'stone';
declare const PALETTES: Palette[];
interface ThemeState {
    theme: Theme;
    palette: Palette;
    setTheme: (theme: Theme) => void;
    setPalette: (palette: Palette) => void;
    syncTheme: () => void;
    initTheme: (preferred?: Theme, colorScheme?: 'light' | 'dark' | 'system') => void;
    initPalette: (preferred?: Palette) => void;
}
declare const useTheme: zustand.UseBoundStore<zustand.StoreApi<ThemeState>>;
declare function useInitTheme(preferred?: Theme, colorScheme?: 'light' | 'dark' | 'system', preferredPalette?: Palette): void;

type ToastVariant = 'success' | 'error';
interface ToastOptions {
    duration?: number;
    title?: string;
    actions?: string[];
    allowClose?: boolean;
    variant?: ToastVariant;
    onClose?: (action?: string) => void;
}
interface ToastState extends ToastOptions {
    id: string;
    message: string;
    timestamp: number;
}
declare function removeToast(id: string): void;
declare function useToast(): {
    toast: (message: string, options?: ToastOptions) => void;
    toasts: ToastState[];
};

type StrokeWidth = '0.5' | '1' | '1.5' | '2' | '3' | '4';
interface IconProps extends Omit<HTMLAttributes<HTMLElement>, 'color' | 'size'> {
    color?: FontColor;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    variant?: 'input';
    rotate?: number;
    strokeWidth?: StrokeWidth;
    strokeColor?: StrokeColor;
    fillColor?: FillColor;
}
declare function Icon({ color, size, variant, rotate, strokeWidth, strokeColor, fillColor, style, className, children, ...props }: IconProps): react_jsx_runtime.JSX.Element;

interface ImageProps extends HTMLAttributes<HTMLImageElement> {
    src: string;
    alt?: string;
    objectFit?: ObjectFit;
    isCentered?: boolean;
    borderRadius?: Responsive$1<BorderRadius>;
    shadow?: Responsive$1<BoxShadow>;
}
declare function Image({ src, alt, objectFit, isCentered, borderRadius, shadow, className, ...props }: ImageProps): react_jsx_runtime.JSX.Element;

interface InputProps extends InputHTMLAttributes<HTMLInputElement>, InputFieldVariants {
}
/**
 * Classes used to flatten a standalone `Input` / `Textarea` when it is rendered
 * inside an `InputGroup`. The group owns the border, background and focus ring.
 */
declare const inputGroupControlClasses: string[];
declare const Input: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, InputFieldVariants {
}
declare const Textarea: react.ForwardRefExoticComponent<TextareaProps & react.RefAttributes<HTMLTextAreaElement>>;

interface InputGroupProps extends HTMLAttributes<HTMLDivElement>, InputFieldVariants {
}
declare const InputGroup: react.ForwardRefExoticComponent<InputGroupProps & react.RefAttributes<HTMLDivElement>>;
type InputGroupAddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end';
interface InputGroupAddonProps extends HTMLAttributes<HTMLDivElement> {
    align?: InputGroupAddonAlign;
}
declare const InputGroupAddon: react.ForwardRefExoticComponent<InputGroupAddonProps & react.RefAttributes<HTMLDivElement>>;
type InputGroupButtonSize = 'xs' | 'sm' | 'icon-xs' | 'icon-sm';
interface InputGroupButtonProps extends Omit<ButtonProps, 'size'> {
    size?: InputGroupButtonSize;
}
declare const InputGroupButton: react.ForwardRefExoticComponent<Omit<InputGroupButtonProps, "ref"> & react.RefAttributes<HTMLButtonElement>>;
declare const InputGroupText: react.ForwardRefExoticComponent<HTMLAttributes<HTMLSpanElement> & react.RefAttributes<HTMLSpanElement>>;
declare const InputGroupInput: react.ForwardRefExoticComponent<InputProps & react.RefAttributes<HTMLInputElement>>;
declare const InputGroupTextarea: react.ForwardRefExoticComponent<TextareaProps & react.RefAttributes<HTMLTextAreaElement>>;

type KbdProps = HTMLAttributes<HTMLElement>;
declare function Kbd({ className, children, ...props }: KbdProps): react_jsx_runtime.JSX.Element;
type KbdGroupProps = HTMLAttributes<HTMLElement>;
declare function KbdGroup({ className, children, ...props }: KbdGroupProps): react_jsx_runtime.JSX.Element;

declare const labelClasses: string[];
interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
    /** @deprecated Use `className` instead. Kept for backwards compatibility. */
    size?: Responsive$1<FontSize>;
    /** @deprecated Use `className` instead. Kept for backwards compatibility. */
    weight?: Responsive$1<FontWeight>;
}
declare const Label: react.ForwardRefExoticComponent<LabelProps & react.RefAttributes<HTMLLabelElement>>;

interface LoadingProps extends BoxProps {
    size?: 'sm' | 'md' | 'lg';
    icon?: 'dots' | 'spinner';
    placement?: 'absolute' | 'center' | 'inline';
    className?: string;
}
declare function Loading({ size, placement, icon, className, ...props }: LoadingProps): react_jsx_runtime.JSX.Element;

type Breakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
type Responsive<T> = T | Partial<Record<Breakpoint, T>>;
declare function mapDisplay(value: Responsive<string> | undefined): string;
declare function mapPosition(value: Responsive<string> | undefined): string;
declare function mapOverflow(value: Responsive<string> | undefined, axis?: 'x' | 'y'): string;
declare function mapCursor(value: Responsive<string> | undefined): string;
declare function mapOpacity(value: Responsive<string> | undefined): string;
declare function mapPointerEvents(value: Responsive<string> | undefined): string;
declare function mapPadding(value: Responsive<string> | undefined, side?: string): string;
declare function mapMargin(value: Responsive<string> | undefined, side?: string): string;
declare function mapGap(value: Responsive<string> | undefined, axis?: 'x' | 'y'): string;
declare function mapSpace(value: Responsive<string> | undefined, axis: 'x' | 'y'): string;
declare function mapFontSize(value: Responsive<string> | undefined): string;
declare function mapHeadingSize(value: Responsive<string> | undefined): string;
declare function mapFontWeight(value: Responsive<string> | undefined): string;
declare function mapTextColor(value: string | undefined): string;
declare function mapBackgroundColor(value: string | undefined): string;
declare function mapBorderRadius(value: Responsive<string> | undefined): string;
declare function mapBorderWidth(value: Responsive<string> | undefined): string;
declare function mapShadow(value: Responsive<string> | undefined): string;
declare function mapFlexDirection(value: Responsive<string> | undefined): string;
declare function mapFlexWrap(value: Responsive<string> | undefined): string;
declare function mapJustifyContent(value: Responsive<string> | undefined): string;
declare function mapJustifyItems(value: Responsive<string> | undefined): string;
declare function mapAlignContent(value: Responsive<string> | undefined): string;
declare function mapAlignItems(value: Responsive<string> | undefined): string;
declare function mapAlignSelf(value: Responsive<string> | undefined): string;
declare function mapTextAlign(value: Responsive<string> | undefined): string;
declare function mapTextWrap(value: Responsive<string> | undefined): string;
declare function mapTextTransform(value: Responsive<string> | undefined): string;
declare function mapLetterSpacing(value: Responsive<string> | undefined): string;
declare function mapLineHeight(value: Responsive<string> | undefined): string;
declare function mapWhitespace(value: Responsive<string> | undefined): string;
declare function mapWordBreak(value: Responsive<string> | undefined): string;
declare function mapVerticalAlign(value: Responsive<string> | undefined): string;
declare function mapTextDecorationStyle(value: Responsive<string> | undefined): string;
declare function mapTextIndent(value: Responsive<string> | undefined): string;
declare function mapGridAutoFlow(value: Responsive<string> | undefined): string;
declare function mapGridColumns(value: Responsive<string> | undefined): string;
declare function mapGridRows(value: Responsive<string> | undefined): string;
declare function mapBorder(value: Responsive<string | boolean> | undefined): string;
declare function mapBorderColor(value: string | undefined): string;
declare function getCssColorValue(value: string | undefined): string | undefined;
declare function mapWidth(value: Responsive<string> | undefined): string;
declare function mapHeight(value: Responsive<string> | undefined): string;
declare function mapMinWidth(value: Responsive<string> | undefined): string;
declare function mapMaxWidth(value: Responsive<string> | undefined): string;
declare function mapMinHeight(value: Responsive<string> | undefined): string;
declare function mapMaxHeight(value: Responsive<string> | undefined): string;
declare function isWidthPreset(value: string): boolean;
declare function isHeightPreset(value: string): boolean;
declare function isMinWidthPreset(value: string): boolean;
declare function isMaxWidthPreset(value: string): boolean;
declare function isMinHeightPreset(value: string): boolean;
declare function isMaxHeightPreset(value: string): boolean;
type StatePrefix = 'hover' | 'focus' | 'active';
interface StateStylesInput {
    color?: string | boolean;
    backgroundColor?: string | boolean;
    borderColor?: string | boolean;
    opacity?: string;
}
declare function mapStateStyles(prefix: StatePrefix, styles: StateStylesInput | undefined): string;

interface MenubarProps extends Omit<Menubar$1.Props, 'disabled'> {
    isDisabled?: boolean;
    children?: ReactNode;
}
declare function Menubar({ isDisabled, className, children, ...props }: MenubarProps): react_jsx_runtime.JSX.Element;
interface MenubarMenuProps extends Omit<Menu$1.Root.Props, 'children' | 'disabled'> {
    label: ReactNode;
    isDisabled?: boolean;
    children?: ReactNode;
}
declare function MenubarMenu({ label, isDisabled, children, ...props }: MenubarMenuProps): react_jsx_runtime.JSX.Element;

interface MeterProps extends Omit<Meter$1.Root.Props, 'min' | 'max' | 'format'> {
    value: number;
    minValue?: number;
    maxValue?: number;
    label?: string;
    showValue?: boolean;
    formatOptions?: Intl.NumberFormatOptions;
}
declare function Meter({ value, minValue, maxValue, label, showValue, formatOptions, className, ...props }: MeterProps): react_jsx_runtime.JSX.Element;

interface ModalProps extends Dialog$1.Portal.Props {
    children?: ReactNode;
    /** Controlled open state. Only used when the modal is not wrapped in a `DialogTrigger`. */
    isOpen?: boolean;
    /** Initial open state. Only used when the modal is not wrapped in a `DialogTrigger`. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    placement?: 'center' | 'fullscreen';
    /** Renders a quiet close button in the top-right corner. */
    showCloseButton?: boolean;
    className?: string;
    style?: CSSProperties;
}
declare function Modal({ placement, children, className, style, isOpen, defaultOpen, onOpenChange, showCloseButton, ...props }: ModalProps): react_jsx_runtime.JSX.Element;
/** Explicit, shadcn-style parts for composing a modal without the two-child `DialogTrigger`. */
interface ModalTriggerProps extends Dialog$1.Trigger.Props {
}
declare function ModalTrigger(props: ModalTriggerProps): react_jsx_runtime.JSX.Element;
interface ModalCloseProps extends Dialog$1.Close.Props {
}
declare function ModalClose(props: ModalCloseProps): react_jsx_runtime.JSX.Element;
interface ModalTitleProps extends Dialog$1.Title.Props {
}
declare function ModalTitle({ className, ...props }: ModalTitleProps): react_jsx_runtime.JSX.Element;
interface ModalDescriptionProps extends Dialog$1.Description.Props {
}
declare function ModalDescription({ className, ...props }: ModalDescriptionProps): react_jsx_runtime.JSX.Element;

interface NavbarProps extends HTMLAttributes<HTMLElement> {
    /** Shows the dropdown arrow on items that have a label. Defaults to `true`. */
    showArrow?: boolean;
}
declare function Navbar({ showArrow, className, children, color: _color, ...props }: NavbarProps): react_jsx_runtime.JSX.Element;
interface NavbarItemProps extends HTMLAttributes<HTMLElement> {
    /** Item label. When provided, the item becomes a trigger with a dropdown built from `children`. */
    label?: string;
    children?: ReactNode;
}
declare function NavbarItem({ label, children, className, color: _color, ...props }: NavbarItemProps): react_jsx_runtime.JSX.Element;
interface NavbarLinkProps extends NavigationMenu.Link.Props {
}
/** A semantic navigation link. Renders an `<a>` element and integrates with keyboard navigation. */
declare function NavbarLink({ className, ...props }: NavbarLinkProps): react_jsx_runtime.JSX.Element;

interface NumberFieldProps extends Omit<NumberField$1.Root.Props, 'onValueChange'> {
    label?: string;
    placeholder?: string;
    minValue?: number;
    maxValue?: number;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    isRequired?: boolean;
    formatOptions?: Intl.NumberFormatOptions;
    onChange?: (value: number | null) => void;
    /** Labels announced for the stepper buttons. */
    decrementLabel?: string;
    incrementLabel?: string;
}
declare const NumberField: react.ForwardRefExoticComponent<Omit<NumberFieldProps, "ref"> & react.RefAttributes<HTMLDivElement>>;

interface OTPFieldProps extends Omit<OTPField$1.Root.Props, 'length' | 'onValueChange' | 'onValueComplete'> {
    length?: number;
    label?: string;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    isRequired?: boolean;
    onChange?: (value: string) => void;
    onComplete?: (value: string) => void;
}
declare const OTPFieldSeparator: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;
declare const OTPField: react.ForwardRefExoticComponent<Omit<OTPFieldProps, "ref"> & react.RefAttributes<HTMLDivElement>>;

interface DialogTriggerProps {
    children: ReactNode;
    overlayType?: 'alert-dialog' | 'dialog' | 'popover';
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
declare function DialogTrigger({ children, overlayType, isOpen, defaultOpen, onOpenChange, }: DialogTriggerProps): react_jsx_runtime.JSX.Element;
interface TooltipTriggerProps {
    children: ReactNode;
    delay?: number;
    closeDelay?: number;
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    isDisabled?: boolean;
}
declare function TooltipTrigger({ children, delay, closeDelay, isOpen, defaultOpen, onOpenChange, isDisabled, }: TooltipTriggerProps): react_jsx_runtime.JSX.Element;
interface MenuTriggerProps {
    children: ReactNode;
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
}
declare function MenuTrigger({ children, isOpen, defaultOpen, onOpenChange }: MenuTriggerProps): react_jsx_runtime.JSX.Element;
interface FileTriggerProps {
    children: ReactElement;
    acceptedFileTypes?: string[];
    allowsMultiple?: boolean;
    onSelect?: (files: FileList | null) => void;
}
declare function FileTrigger({ children, acceptedFileTypes, allowsMultiple, onSelect, }: FileTriggerProps): react_jsx_runtime.JSX.Element;
declare function Focusable({ children }: {
    children: ReactElement;
}): ReactElement<any, string | react.JSXElementConstructor<any>>;
declare function Pressable({ children, onPress, }: {
    children: ReactElement;
    onPress?: (event: MouseEvent<HTMLElement>) => void;
}): ReactElement<{
    onClick?: (event: MouseEvent<HTMLElement>) => void;
}, string | react.JSXElementConstructor<any>>;
declare function RouterProvider({ children }: {
    children?: ReactNode;
}): ReactNode;

interface PageHeaderProps extends RowProps {
    children?: ReactNode;
}
declare function PageHeader({ children, ...props }: PageHeaderProps): react_jsx_runtime.JSX.Element;
interface PageHeaderTitleProps extends Omit<ColumnProps, 'title'> {
    title: ReactNode;
    description?: ReactNode;
    breadcrumb?: ReactNode;
}
declare function PageHeaderTitle({ title, description, breadcrumb, children, ...props }: PageHeaderTitleProps): react_jsx_runtime.JSX.Element;
interface PageHeaderActionsProps extends RowProps {
    children?: ReactNode;
}
declare function PageHeaderActions({ children, ...props }: PageHeaderActionsProps): react_jsx_runtime.JSX.Element;

interface PaginationContentProps extends HTMLAttributes<HTMLUListElement> {
}
declare function PaginationContent({ className, ...props }: PaginationContentProps): react_jsx_runtime.JSX.Element;
interface PaginationItemProps extends HTMLAttributes<HTMLLIElement> {
}
declare function PaginationItem({ className, ...props }: PaginationItemProps): react_jsx_runtime.JSX.Element;
interface PaginationLinkProps extends Omit<ComponentProps<'a'>, 'color'> {
    isActive?: boolean;
    isDisabled?: boolean;
    size?: ButtonProps['size'];
    children?: ReactNode;
}
/** A pagination control rendered as an anchor but styled as a Button. */
declare function PaginationLink({ className, isActive, isDisabled, size, children, ...props }: PaginationLinkProps): react_jsx_runtime.JSX.Element;
interface PaginationNavProps extends PaginationLinkProps {
    /** Visible label, hidden on small screens. */
    text?: string;
}
declare function PaginationPrevious({ className, text, size, ...props }: PaginationNavProps): react_jsx_runtime.JSX.Element;
declare function PaginationNext({ className, text, size, ...props }: PaginationNavProps): react_jsx_runtime.JSX.Element;
interface PaginationEllipsisProps extends HTMLAttributes<HTMLSpanElement> {
}
declare function PaginationEllipsis({ className, ...props }: PaginationEllipsisProps): react_jsx_runtime.JSX.Element;
interface PaginationRenderLinkProps {
    children?: ReactNode;
    'aria-current'?: 'page' | undefined;
    'aria-label'?: string;
    onClick?: (event: MouseEvent) => void;
    [key: string]: unknown;
}
interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
    pageCount?: number;
    totalItems?: number;
    pageSize?: number;
    page?: number;
    defaultPage?: number;
    siblingCount?: number;
    isDisabled?: boolean;
    onChange?: (page: number) => void;
    /**
     * Render each page control with a router aware link. Receives the target page
     * number and the props that must be spread onto the rendered element.
     */
    renderLink?: (page: number, props: PaginationRenderLinkProps) => ReactElement;
}
declare function Pagination({ pageCount, totalItems, pageSize, page, defaultPage, siblingCount, isDisabled, onChange, renderLink, className, ...props }: PaginationProps): react_jsx_runtime.JSX.Element;

interface PasswordFieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    /** Controls whether the value is visible. Leave undefined for uncontrolled behavior. */
    isRevealed?: boolean;
    defaultRevealed?: boolean;
    onRevealChange?: (revealed: boolean) => void;
}
declare const PasswordField: react.ForwardRefExoticComponent<PasswordFieldProps & react.RefAttributes<HTMLInputElement>>;

interface PopoverProps extends Omit<Popover$1.Positioner.Props, 'children' | 'className'> {
    children?: ReactNode;
    isFullscreen?: boolean;
    /** Controlled open state. Only used when the popover is not wrapped in a `DialogTrigger`. */
    isOpen?: boolean;
    /** Initial open state. Only used when the popover is not wrapped in a `DialogTrigger`. */
    defaultOpen?: boolean;
    isNonModal?: boolean;
    triggerRef?: React.RefObject<Element | null>;
    className?: string;
    onOpenChange?: (open: boolean) => void;
}
declare function Popover({ children, isFullscreen, className, isOpen, defaultOpen, isNonModal, triggerRef: _triggerRef, onOpenChange, sideOffset, ...props }: PopoverProps): react_jsx_runtime.JSX.Element;
/** Explicit, shadcn-style parts. */
interface PopoverTriggerProps extends Popover$1.Trigger.Props {
}
declare function PopoverTrigger(props: PopoverTriggerProps): react_jsx_runtime.JSX.Element;
interface PopoverCloseProps extends Popover$1.Close.Props {
}
declare function PopoverClose(props: PopoverCloseProps): react_jsx_runtime.JSX.Element;
interface PopoverTitleProps extends Popover$1.Title.Props {
}
declare function PopoverTitle({ className, ...props }: PopoverTitleProps): react_jsx_runtime.JSX.Element;
interface PopoverDescriptionProps extends Popover$1.Description.Props {
}
declare function PopoverDescription({ className, ...props }: PopoverDescriptionProps): react_jsx_runtime.JSX.Element;

declare const PreviewCard: <Payload>(props: PreviewCard$1.Root.Props<Payload>) => React.JSX.Element;
type PreviewCardProps = PreviewCard$1.Root.Props;
declare const PreviewCardTrigger: PreviewCard$1.Trigger;
type PreviewCardTriggerProps = PreviewCard$1.Trigger.Props;
interface PreviewCardContentProps extends PreviewCard$1.Popup.Props {
    positionerProps?: PreviewCard$1.Positioner.Props;
    portalProps?: PreviewCard$1.Portal.Props;
}
declare const PreviewCardContent: react.ForwardRefExoticComponent<Omit<PreviewCardContentProps, "ref"> & react.RefAttributes<HTMLDivElement>>;

interface ProgressTrackProps extends Progress.Track.Props {
}
declare function ProgressTrack({ className, ...props }: ProgressTrackProps): react_jsx_runtime.JSX.Element;
interface ProgressIndicatorProps extends Progress.Indicator.Props {
}
declare function ProgressIndicator({ className, ...props }: ProgressIndicatorProps): react_jsx_runtime.JSX.Element;
interface ProgressLabelProps extends Progress.Label.Props {
}
declare function ProgressLabel({ className, ...props }: ProgressLabelProps): react_jsx_runtime.JSX.Element;
interface ProgressValueProps extends Progress.Value.Props {
}
declare function ProgressValue({ className, ...props }: ProgressValueProps): react_jsx_runtime.JSX.Element;
interface ProgressBarProps extends ProgressRoot.Props {
    showPercentage?: boolean;
    label?: string;
}
declare function ProgressBar({ className, showPercentage, label, children, ...props }: ProgressBarProps): react_jsx_runtime.JSX.Element;

interface ProgressCircleProps extends ProgressRoot.Props {
    showPercentage?: boolean;
}
declare function ProgressCircle({ className, showPercentage, value, min, max, ...props }: ProgressCircleProps): react_jsx_runtime.JSX.Element;

interface RadioGroupProps extends Omit<RadioGroupProps$1, 'disabled' | 'readOnly' | 'onChange' | 'onValueChange'> {
    children?: ReactNode;
    label?: string;
    isDisabled?: boolean;
    isReadOnly?: boolean;
    onChange?: (value: string) => void;
}
declare function RadioGroup({ label, children, className, isDisabled, isReadOnly, onChange, ...props }: RadioGroupProps): react_jsx_runtime.JSX.Element;
interface RadioProps extends Omit<RadioRoot.Props, 'disabled'> {
    isDisabled?: boolean;
}
declare function Radio({ children, className, isDisabled, id, ...props }: RadioProps): react_jsx_runtime.JSX.Element;

interface ResizablePanelGroupProps extends Omit<GroupProps, 'orientation'> {
    direction?: 'horizontal' | 'vertical';
}
declare function ResizablePanelGroup({ direction, className, ...props }: ResizablePanelGroupProps): react_jsx_runtime.JSX.Element;
interface ResizablePanelProps extends PanelProps {
}
declare function ResizablePanel({ className, ...props }: ResizablePanelProps): react_jsx_runtime.JSX.Element;
interface ResizableHandleProps extends SeparatorProps$1 {
    withHandle?: boolean;
}
declare function ResizableHandle({ withHandle, className, ...props }: ResizableHandleProps): react_jsx_runtime.JSX.Element;

interface ScrollAreaProps extends ScrollArea$1.Root.Props {
    maxHeight?: string | number;
    orientation?: 'vertical' | 'horizontal' | 'both';
    children?: ReactNode;
    className?: string;
    style?: CSSProperties;
}
declare function ScrollArea({ maxHeight, orientation, className, style, children, ...props }: ScrollAreaProps): react_jsx_runtime.JSX.Element;

interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'onSearch'> {
    label?: string;
    delay?: number;
    onChange?: (value: string) => void;
    onSearch?: (value: string) => void;
}
declare const SearchField: react.ForwardRefExoticComponent<SearchFieldProps & react.RefAttributes<HTMLInputElement>>;

interface SelectValueRenderProps {
    defaultChildren: ReactNode;
    isPlaceholder: boolean;
}
interface SelectItemOption {
    label: ReactNode;
    value: string | number;
}
interface SelectProps extends Omit<Select$1.Root.Props<string | number>, 'children' | 'value' | 'defaultValue' | 'items' | 'disabled' | 'onValueChange'> {
    children?: ReactNode;
    items?: ReadonlyArray<string | number | SelectItemOption>;
    value?: string | number;
    defaultValue?: string | number;
    label?: string;
    placeholder?: string;
    isLoading?: boolean;
    /** Compat alias for the Base UI `disabled` prop. */
    isDisabled?: boolean;
    disabled?: boolean;
    /** Size of the trigger. Emits `data-size` on the trigger element. */
    size?: 'sm' | 'md';
    allowSearch?: boolean;
    searchValue?: string;
    searchDelay?: number;
    isFullscreen?: boolean;
    /** When set, the list is wrapped in a `ScrollArea` capped at this height. */
    maxHeight?: string | number;
    showIcon?: boolean;
    alignItemWithTrigger?: boolean;
    onSearch?: (value: string) => void;
    onChange?: (value: string | number | null) => void;
    onValueChange?: Select$1.Root.Props<string | number>['onValueChange'];
    triggerProps?: Select$1.Trigger.Props;
    /** @deprecated Use `triggerProps` instead. */
    buttonProps?: Select$1.Trigger.Props;
    listProps?: ListProps;
    popoverProps?: Select$1.Positioner.Props;
    renderValue?: ReactNode | ((values: SelectValueRenderProps) => ReactNode);
    className?: string;
}
declare function Select({ value, defaultValue, label, placeholder, isLoading, isDisabled, disabled, size, allowSearch, searchValue, searchDelay, isFullscreen, maxHeight, showIcon, alignItemWithTrigger, onSearch, onChange, onValueChange, triggerProps, buttonProps, listProps, popoverProps, renderValue, className, children, items, onOpenChange, id, ...props }: SelectProps): react_jsx_runtime.JSX.Element;

interface SheetProps extends Dialog$1.Portal.Props {
    children?: ReactNode;
    side?: 'left' | 'right' | 'top' | 'bottom';
    size?: string | number;
    /** Controlled open state. Only used when the sheet is not wrapped in a `DialogTrigger`. */
    isOpen?: boolean;
    /** Initial open state. Only used when the sheet is not wrapped in a `DialogTrigger`. */
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /**
     * Renders a close button in the top-right corner. Defaults to `true` unless a `SheetHeader`
     * (which renders its own close button) is present, so there is never more than one.
     */
    showCloseButton?: boolean;
    className?: string;
    style?: CSSProperties;
}
declare function Sheet({ side, size, children, className, style, isOpen, defaultOpen, onOpenChange, showCloseButton, ...props }: SheetProps): react_jsx_runtime.JSX.Element;
interface SheetHeaderProps {
    title?: ReactNode;
    showClose?: boolean;
    className?: string;
    children?: ReactNode;
}
declare function SheetHeader({ title, showClose, className, children }: SheetHeaderProps): react_jsx_runtime.JSX.Element;
/** Explicit, shadcn-style parts. */
interface SheetTriggerProps extends Dialog$1.Trigger.Props {
}
declare function SheetTrigger(props: SheetTriggerProps): react_jsx_runtime.JSX.Element;
interface SheetCloseProps extends Dialog$1.Close.Props {
}
declare function SheetClose(props: SheetCloseProps): react_jsx_runtime.JSX.Element;
interface SheetTitleProps extends Dialog$1.Title.Props {
}
declare function SheetTitle({ className, ...props }: SheetTitleProps): react_jsx_runtime.JSX.Element;
interface SheetDescriptionProps extends Dialog$1.Description.Props {
}
declare function SheetDescription({ className, ...props }: SheetDescriptionProps): react_jsx_runtime.JSX.Element;

interface SkeletonProps extends BoxProps {
}
/**
 * Placeholder block shown while content loads.
 *
 * Sizing can come either from the `width`/`height`/`borderRadius` props or from
 * utility classes passed via `className` (e.g. `className="size-10 rounded-full"`).
 */
declare function Skeleton({ borderRadius, className, ...props }: SkeletonProps): react_jsx_runtime.JSX.Element;
interface SkeletonTextProps extends ColumnProps {
    lines?: number;
    lastLineWidth?: BoxProps['width'];
    lineHeight?: BoxProps['height'];
}
declare function SkeletonText({ lines, lastLineWidth, lineHeight, ...props }: SkeletonTextProps): react_jsx_runtime.JSX.Element;
interface SkeletonAvatarProps extends Omit<SkeletonProps, 'width' | 'height' | 'borderRadius'> {
    size?: 'sm' | 'md' | 'lg';
}
declare function SkeletonAvatar({ size, ...props }: SkeletonAvatarProps): react_jsx_runtime.JSX.Element;

type SliderValue = number | number[];
interface SliderProps extends Omit<Slider$1.Root.Props<SliderValue>, 'disabled' | 'onChange' | 'onValueChange' | 'onValueCommitted'> {
    className?: string;
    label?: ReactNode;
    showValue?: boolean;
    isDisabled?: boolean;
    onChange?: (value: SliderValue) => void;
    onChangeEnd?: (value: SliderValue) => void;
}
declare function Slider({ className, showValue, label, isDisabled, onChange, onChangeEnd, value, defaultValue, min, max, orientation, ...props }: SliderProps): react_jsx_runtime.JSX.Element;

interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
    size?: 'sm' | 'md' | 'lg';
    quiet?: boolean;
    isDisabled?: boolean;
}
declare function Spinner(props: SpinnerProps): react_jsx_runtime.JSX.Element;

interface StatusLightProps {
    color?: string;
    variant?: 'info' | 'success' | 'warning' | 'error' | 'active' | 'inactive' | 'none';
    className?: string;
    children?: ReactNode;
}
declare function StatusLight(props: StatusLightProps): react_jsx_runtime.JSX.Element;

declare const switchVariants: tailwind_variants.TVReturnType<{
    size: {
        sm: {
            root: string;
            thumb: string;
        };
        md: {
            root: string;
            thumb: string;
        };
    };
}, {
    root: string[];
    thumb: string[];
}, undefined, {
    size: {
        sm: {
            root: string;
            thumb: string;
        };
        md: {
            root: string;
            thumb: string;
        };
    };
}, {
    root: string[];
    thumb: string[];
}, tailwind_variants.TVReturnType<{
    size: {
        sm: {
            root: string;
            thumb: string;
        };
        md: {
            root: string;
            thumb: string;
        };
    };
}, {
    root: string[];
    thumb: string[];
}, undefined, unknown, unknown, undefined>>;
type SwitchVariants = VariantProps<typeof switchVariants>;
interface SwitchProps extends Omit<Switch$1.Root.Props, 'checked' | 'defaultChecked' | 'disabled' | 'onCheckedChange' | 'value'>, SwitchVariants {
    className?: string;
    children?: ReactNode;
    label?: string;
    /**
     * When a `boolean`, acts as a deprecated alias for `isSelected`. When a `string`, it is
     * forwarded to the underlying input as the form value. Prefer `isSelected` for checked state.
     */
    value?: string | boolean;
    isSelected?: boolean;
    defaultSelected?: boolean;
    isDisabled?: boolean;
    onChange?: (selected: boolean) => void;
}
declare function Switch({ label, children, className, size, isSelected, defaultSelected, isDisabled, onChange, value, id, ...props }: SwitchProps): react_jsx_runtime.JSX.Element;

type TabListVariant = 'line' | 'default';
interface TabsProps extends Omit<Tabs$1.Root.Props, 'value' | 'defaultValue' | 'onValueChange'> {
    children?: ReactNode;
    /** Controlled value. Alias of `value`. */
    selectedKey?: string;
    value?: string;
    /** Uncontrolled value. Alias of `defaultValue`. */
    defaultSelectedKey?: string;
    defaultValue?: string;
    onSelectionChange?: (key: string) => void;
    onValueChange?: Tabs$1.Root.Props['onValueChange'];
}
interface TabListProps extends Tabs$1.List.Props {
    children?: ReactNode;
    /**
     * `line` renders an underlined tab list with an animated indicator.
     * `default` renders a pill-style segmented control.
     *
     * @default 'line'
     */
    variant?: TabListVariant;
}
interface TabProps extends Omit<Tabs$1.Tab.Props, 'value' | 'disabled'> {
    id?: string;
    value?: string;
    isDisabled?: boolean;
    href?: string;
}
interface TabPanelProps extends Omit<Tabs$1.Panel.Props, 'value'> {
    id?: string;
    value?: string;
}
declare function Tabs({ children, className, selectedKey, value, defaultSelectedKey, defaultValue, orientation, onSelectionChange, onValueChange, ...props }: TabsProps): react_jsx_runtime.JSX.Element;
declare function TabList({ children, className, variant, ...props }: TabListProps): react_jsx_runtime.JSX.Element;
interface TabIndicatorProps extends Tabs$1.Indicator.Props {
}
declare function TabIndicator({ className, ...props }: TabIndicatorProps): react_jsx_runtime.JSX.Element;
declare function Tab({ id, value, isDisabled, href, children, className, ...props }: TabProps): react_jsx_runtime.JSX.Element;
declare function TabPanel({ id, value, children, className, ...props }: TabPanelProps): react_jsx_runtime.JSX.Element;

interface TagGroupProps extends HTMLAttributes<HTMLDivElement> {
    label?: string;
    children?: ReactNode;
    onRemove?: (keys: Set<Key>) => void;
}
declare function TagGroup({ label, children, className, onRemove, ...props }: TagGroupProps): react_jsx_runtime.JSX.Element;
interface TagProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'id'>, TagVariants {
    id?: string | number;
    children?: ReactNode;
    isDisabled?: boolean;
}
declare function Tag({ id, variant, children, className, isDisabled, ...props }: TagProps): react_jsx_runtime.JSX.Element;

type NativeFieldProps = Omit<InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'>;
interface TextFieldProps extends NativeFieldProps {
    label?: string;
    description?: ReactNode;
    error?: ReactNode;
    placeholder?: string;
    allowCopy?: boolean;
    asTextArea?: boolean;
    resize?: 'vertical' | 'horizontal' | 'both' | 'none';
    variant?: 'quiet' | 'none';
    isReadOnly?: boolean;
    isDisabled?: boolean;
    onChange?: (value: any) => void;
}
type FieldElement = HTMLInputElement | HTMLTextAreaElement;
declare const TextField: react.ForwardRefExoticComponent<TextFieldProps & react.RefAttributes<FieldElement>>;

interface ThemeButtonProps extends Omit<ButtonProps, 'target'> {
    target?: RefObject<HTMLElement | null> | HTMLElement;
}
declare function ThemeButton({ className, variant, target, onPress, ...props }: ThemeButtonProps): react_jsx_runtime.JSX.Element;

type ThemeMode = 'light' | 'dark' | 'system';
interface ThemeSwitcherProps {
    className?: string;
}
declare function ThemeSwitcher({ className }: ThemeSwitcherProps): react_jsx_runtime.JSX.Element;

declare const toggleVariants: tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        outline: string;
        /** @deprecated Kept for backward compatibility with `<ToggleGroup variant="primary" />`. */
        primary: string[];
    };
    size: {
        sm: string;
        md: string;
        lg: string;
    };
}, undefined, string[], {
    variant: {
        default: string;
        outline: string;
        /** @deprecated Kept for backward compatibility with `<ToggleGroup variant="primary" />`. */
        primary: string[];
    };
    size: {
        sm: string;
        md: string;
        lg: string;
    };
}, undefined, tailwind_variants.TVReturnType<{
    variant: {
        default: string;
        outline: string;
        /** @deprecated Kept for backward compatibility with `<ToggleGroup variant="primary" />`. */
        primary: string[];
    };
    size: {
        sm: string;
        md: string;
        lg: string;
    };
}, undefined, string[], unknown, unknown, undefined>>;
type ToggleVariants = VariantProps<typeof toggleVariants>;
interface ToggleProps extends Omit<ToggleProps$1<string>, 'defaultValue' | 'onChange'>, ToggleVariants {
    className?: string;
    label?: string;
    value?: string;
    isSelected?: boolean;
    defaultSelected?: boolean;
    isDisabled?: boolean;
    onChange?: (selected: boolean) => void;
}
declare function Toggle({ label, children, className, variant, size, pressed, defaultPressed, disabled, isSelected, defaultSelected, isDisabled, onChange, onPressedChange, ...props }: ToggleProps): react_jsx_runtime.JSX.Element;

interface ToggleGroupProps extends Omit<ToggleGroupProps$1<string>, 'value' | 'defaultValue' | 'onChange' | 'onValueChange'>, ToggleVariants {
    label?: string;
    value?: string[];
    defaultValue?: string[];
    /** Gap between items, in Tailwind spacing units. `0` renders a joined group. */
    spacing?: number;
    orientation?: 'horizontal' | 'vertical';
    onChange?: (value: string[]) => void;
    selectionMode?: 'single' | 'multiple';
    selectedKeys?: Iterable<string>;
    defaultSelectedKeys?: Iterable<string>;
    onSelectionChange?: (value: Selection) => void;
}
declare function ToggleGroup({ label, value, defaultValue, variant, size, spacing, orientation, onChange, className, children, selectionMode, selectedKeys, defaultSelectedKeys, onSelectionChange, ...props }: ToggleGroupProps): react_jsx_runtime.JSX.Element;
interface ToggleGroupItemProps extends Omit<ToggleProps$1<string>, 'disabled'>, ToggleVariants {
    id?: string;
    isDisabled?: boolean;
}
declare function ToggleGroupItem({ id, className, children, variant, size, isDisabled, ...props }: ToggleGroupItemProps): react_jsx_runtime.JSX.Element;

interface ToolbarProps extends Omit<Toolbar$1.Root.Props, 'disabled'> {
    isDisabled?: boolean;
    children?: ReactNode;
}
declare function Toolbar({ isDisabled, orientation, className, children, ...props }: ToolbarProps): react_jsx_runtime.JSX.Element;
interface ToolbarGroupProps extends Toolbar$1.Group.Props {
    children?: ReactNode;
}
declare function ToolbarGroup({ className, children, ...props }: ToolbarGroupProps): react_jsx_runtime.JSX.Element;
interface ToolbarButtonProps extends Omit<Toolbar$1.Button.Props, 'className'>, ButtonVariants {
    isDisabled?: boolean;
    className?: string;
    children?: ReactNode;
}
/**
 * A toolbar item styled like a `Button`. The button styles are applied directly
 * to the Base UI toolbar button so no nested interactive element is rendered.
 */
declare function ToolbarButton({ isDisabled, disabled, variant, size, className, children, ...props }: ToolbarButtonProps): react_jsx_runtime.JSX.Element;
interface ToolbarLinkProps extends Toolbar$1.Link.Props {
    children?: ReactNode;
}
declare function ToolbarLink({ className, children, ...props }: ToolbarLinkProps): react_jsx_runtime.JSX.Element;
interface ToolbarSeparatorProps extends Toolbar$1.Separator.Props {
}
/**
 * Separator for a `Toolbar`. The orientation is derived from the toolbar via the
 * `data-orientation` attribute set by Base UI, so it flips automatically inside a
 * vertical toolbar.
 */
declare function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps): react_jsx_runtime.JSX.Element;

interface ToastProps extends HTMLAttributes<HTMLDivElement> {
    children?: ReactNode;
    id: string;
    message: string;
    title?: string;
    actions?: string[];
    allowClose?: boolean;
    variant?: 'success' | 'error';
    onClose?: (action?: string) => void;
}
declare function Toast({ id, message, title, actions, allowClose, variant, className, children, onClose, color: _color, ...props }: ToastProps): react_jsx_runtime.JSX.Element;

type ToastPosition = 'top-left' | 'top' | 'top-right' | 'bottom-left' | 'bottom' | 'bottom-right' | 'left' | 'right';
interface ToasterProps {
    duration?: number;
    position?: ToastPosition;
}
declare function Toaster({ duration, position }: ToasterProps): react_jsx_runtime.JSX.Element;

interface ToastProviderProps extends ToasterProps {
    children: ReactNode;
}
declare const ToastContext: react.Context<{}>;
declare function ToastProvider({ children, ...props }: ToastProviderProps): react_jsx_runtime.JSX.Element;

interface ZenTooltipConfig {
    /** How long to wait before opening a tooltip on hover, in milliseconds. */
    delay?: number;
    /** How long to wait before closing a tooltip, in milliseconds. */
    closeDelay?: number;
    /** Window in which an adjacent tooltip opens instantly, in milliseconds. */
    timeout?: number;
}
interface ZenProviderProps {
    theme?: Theme;
    colorScheme?: 'light' | 'dark' | 'system';
    palette?: Palette;
    toast?: ToasterProps;
    /** Shared tooltip grouping/delay config. Defaults to Base UI's own defaults. */
    tooltip?: ZenTooltipConfig;
    children: ReactNode;
}
declare function ZenProvider({ children, theme, colorScheme, palette, toast, tooltip, }: ZenProviderProps): react_jsx_runtime.JSX.Element;

export { Accordion, AccordionContent, AccordionItem, type AccordionItemProps, AccordionPanel, type AccordionPanelProps, type AccordionProps, AccordionTrigger, type AccordionTriggerProps, Alert, AlertDescription, AlertDialog, AlertDialogAction, type AlertDialogActionProps, AlertDialogCancel, type AlertDialogCancelProps, AlertDialogDescription, type AlertDialogDescriptionProps, type AlertDialogProps, AlertDialogTitle, type AlertDialogTitleProps, type AlertProps, AlertTitle, AspectRatio, type AspectRatioProps, Autocomplete, type AutocompleteProps, Avatar, AvatarFallback, type AvatarFallbackProps, AvatarGroup, type AvatarGroupProps, AvatarImage, type AvatarImageProps, type AvatarProps, Badge, type BadgeProps, type BadgeRenderProps, Blockquote, type BlockquoteProps, Box, type BoxProps, type BoxRenderProps, Breadcrumb, BreadcrumbEllipsis, type BreadcrumbEllipsisProps, BreadcrumbItem, type BreadcrumbItemProps, BreadcrumbLink, type BreadcrumbLinkProps, type BreadcrumbLinkRenderProps, BreadcrumbList, type BreadcrumbListProps, BreadcrumbPage, type BreadcrumbPageProps, type BreadcrumbProps, BreadcrumbSeparator, type BreadcrumbSeparatorProps, Breadcrumbs, type BreadcrumbsProps, type BreakpointKey, Button, ButtonGroup, type ButtonGroupOrientation, type ButtonGroupProps, ButtonGroupSeparator, type ButtonGroupSeparatorProps, ButtonGroupText, type ButtonGroupTextProps, type ButtonGroupTextRenderProps, type ButtonProps, type ButtonRenderProps, type ButtonRenderState, Calendar, CalendarDayButton, type CalendarProps, type CalendarSelection, Carousel, type CarouselApi, type CarouselArrowProps, CarouselContent, type CarouselContentProps, type CarouselContextValue, CarouselDots, type CarouselDotsProps, CarouselItem, type CarouselItemProps, CarouselNext, type CarouselOrientation, CarouselPrevious, type CarouselProps, Checkbox, CheckboxGroup, type CheckboxGroupProps, type CheckboxProps, Code, type CodeProps, Collapsible, CollapsiblePanel, type CollapsiblePanelProps, type CollapsibleProps, CollapsibleTrigger, type CollapsibleTriggerProps, Column, type ColumnProps, ComboBox, type ComboBoxItem, type ComboBoxProps, type ComboBoxValue, Command, CommandDialog, type CommandDialogProps, CommandEmpty, type CommandEmptyProps, CommandGroup, type CommandGroupProps, CommandInput, type CommandInputProps, CommandItem, type CommandItemProps, CommandList, type CommandListProps, type CommandProps, CommandSeparator, type CommandSeparatorProps, CommandShortcut, type CommandShortcutProps, ConfirmationDialog, type ConfirmationDialogProps, Container, type ContainerProps, ContextMenu, ContextMenuContent, type ContextMenuContentProps, type ContextMenuProps, ContextMenuRoot, type ContextMenuRootProps, ContextMenuTrigger, type ContextMenuTriggerProps, CopyButton, type CopyButtonProps, DataCard, type DataCardProps, DataColumn, type DataColumnProps, DataTable, type DataTableProps, DatePicker, type DatePickerProps, Dialog, type DialogProps, type DialogRenderProps, DialogTrigger, Dots, type DotsProps, Drawer, DrawerClose, type DrawerCloseProps, DrawerContent, type DrawerContentProps, DrawerDescription, type DrawerDescriptionProps, DrawerFooter, type DrawerFooterProps, DrawerHeader, type DrawerHeaderProps, type DrawerProps, DrawerTitle, type DrawerTitleProps, DrawerTrigger, type DrawerTriggerProps, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, type EmptyMediaProps, EmptyTitle, Field, FieldContent, FieldControl, type FieldControlProps, FieldDescription, type FieldDescriptionProps, FieldError, type FieldErrorProps, FieldGroup, FieldLabel, type FieldLabelProps, FieldLegend, type FieldLegendProps, type FieldOrientation, type FieldProps, FieldSeparator, type FieldSeparatorProps, FieldSet, FieldTitle, FileTrigger, Flexbox, type FlexboxProps, FloatingTooltip, type FloatingTooltipProps, Focusable, Form, FormButtons, type FormButtonsProps, FormController, type FormControllerProps, FormField, FormFieldArray, type FormFieldArrayProps, type FormFieldProps, type FormProps, FormResetButton, type FormResetButtonProps, FormSubmitButton, type FormSubmitButtonProps, Grid, type GridProps, Heading, type HeadingProps, type HoverButtonProps, HoverTrigger, type HoverTriggerProps, Icon, type IconProps, Image, type ImageProps, Input, InputGroup, InputGroupAddon, type InputGroupAddonAlign, type InputGroupAddonProps, InputGroupButton, type InputGroupButtonProps, type InputGroupButtonSize, InputGroupInput, type InputGroupProps, InputGroupText, InputGroupTextarea, type InputProps, Kbd, KbdGroup, type KbdGroupProps, type KbdProps, Label, type LabelProps, List, ListItem, type ListItemProps, ListPrimitiveProvider, type ListProps, ListSection, type ListSectionProps, ListSeparator, type ListSeparatorProps, Loading, LoadingButton, type LoadingButtonProps, type LoadingProps, Menu, MenuItem, type MenuItemProps, type MenuProps, MenuSection, type MenuSectionProps, type MenuSelectionMode, MenuSeparator, type MenuSeparatorProps, MenuShortcut, type MenuShortcutProps, MenuTrigger, type MenuVariant, MenuVariantContext, Menubar, MenubarMenu, type MenubarMenuProps, type MenubarProps, Meter, type MeterProps, Modal, ModalClose, type ModalCloseProps, ModalDescription, type ModalDescriptionProps, type ModalProps, ModalTitle, type ModalTitleProps, ModalTrigger, type ModalTriggerProps, Navbar, NavbarItem, type NavbarItemProps, NavbarLink, type NavbarLinkProps, type NavbarProps, NumberField, type NumberFieldProps, OTPField, type OTPFieldProps, OTPFieldSeparator, PALETTES, PageHeader, PageHeaderActions, type PageHeaderActionsProps, type PageHeaderProps, PageHeaderTitle, type PageHeaderTitleProps, Pagination, PaginationContent, type PaginationContentProps, PaginationEllipsis, type PaginationEllipsisProps, PaginationItem, type PaginationItemProps, PaginationLink, type PaginationLinkProps, type PaginationNavProps, PaginationNext, PaginationPrevious, type PaginationProps, type PaginationRenderLinkProps, type Palette, PasswordField, type PasswordFieldProps, Popover, PopoverClose, type PopoverCloseProps, PopoverDescription, type PopoverDescriptionProps, type PopoverProps, PopoverTitle, type PopoverTitleProps, PopoverTrigger, type PopoverTriggerProps, type PressEvent, Pressable, PreviewCard, PreviewCardContent, type PreviewCardContentProps, type PreviewCardProps, PreviewCardTrigger, type PreviewCardTriggerProps, ProgressBar, type ProgressBarProps, ProgressCircle, type ProgressCircleProps, ProgressIndicator, type ProgressIndicatorProps, ProgressLabel, type ProgressLabelProps, ProgressTrack, type ProgressTrackProps, ProgressValue, type ProgressValueProps, Radio, RadioGroup, type RadioGroupProps, type RadioProps, type RenderProp, ResizableHandle, type ResizableHandleProps, ResizablePanel, ResizablePanelGroup, type ResizablePanelGroupProps, type ResizablePanelProps, RouterProvider, Row, type RowProps, ScrollArea, type ScrollAreaProps, SearchField, type SearchFieldProps, Select, type SelectItemOption, type SelectProps, type SelectValueRenderProps, type Selection, Separator, type SeparatorProps, Sheet, SheetClose, type SheetCloseProps, SheetDescription, type SheetDescriptionProps, SheetHeader, type SheetHeaderProps, type SheetProps, SheetTitle, type SheetTitleProps, SheetTrigger, type SheetTriggerProps, Skeleton, SkeletonAvatar, type SkeletonAvatarProps, type SkeletonProps, SkeletonText, type SkeletonTextProps, Slider, type SliderProps, Spinner, type SpinnerProps, StatusLight, type StatusLightProps, type StrokeWidth, SubMenuTrigger, SubMenuTrigger as SubmenuTrigger, type SubmenuTriggerProps, Switch, type SwitchProps, type SwitchVariants, Tab, TabIndicator, type TabIndicatorProps, TabList, type TabListProps, type TabListVariant, TabPanel, type TabPanelProps, type TabProps, Table, TableBody, TableCaption, type TableCaptionProps, TableCell, type TableCellProps, TableColumn, type TableColumnProps, TableContainer, type TableContainerProps, TableFooter, type TableFooterProps, TableHead, TableHeader, type TableProps, TableRow, type TableRowProps, TableSelectionCheckbox, type TableSelectionCheckboxProps, Tabs, type TabsProps, Tag, TagGroup, type TagGroupProps, type TagProps, Text, TextField, type TextFieldProps, type TextProps, type TextRenderProps, Textarea, type TextareaProps, type Theme, ThemeButton, type ThemeButtonProps, type ThemeMode, ThemeSwitcher, type ThemeSwitcherProps, Toast, ToastContext, type ToastOptions, type ToastPosition, type ToastProps, ToastProvider, type ToastProviderProps, type ToastState, type ToastVariant, Toaster, type ToasterProps, Toggle, ToggleGroup, ToggleGroupItem, type ToggleGroupItemProps, type ToggleGroupProps, type ToggleProps, type ToggleVariants, Toolbar, ToolbarButton, type ToolbarButtonProps, ToolbarGroup, type ToolbarGroupProps, ToolbarLink, type ToolbarLinkProps, type ToolbarProps, ToolbarSeparator, type ToolbarSeparatorProps, Tooltip, TooltipBubble, type TooltipBubbleProps, TooltipContent, type TooltipContentProps, type TooltipProps, TooltipTrigger, ZenProvider, type ZenProviderProps, type ZenTooltipConfig, getCssColorValue, inputGroupControlClasses, isHeightPreset, isMaxHeightPreset, isMaxWidthPreset, isMinHeightPreset, isMinWidthPreset, isWidthPreset, labelClasses, mapAlignContent, mapAlignItems, mapAlignSelf, mapBackgroundColor, mapBorder, mapBorderColor, mapBorderRadius, mapBorderWidth, mapCursor, mapDisplay, mapFlexDirection, mapFlexWrap, mapFontSize, mapFontWeight, mapGap, mapGridAutoFlow, mapGridColumns, mapGridRows, mapHeadingSize, mapHeight, mapJustifyContent, mapJustifyItems, mapLetterSpacing, mapLineHeight, mapMargin, mapMaxHeight, mapMaxWidth, mapMinHeight, mapMinWidth, mapOpacity, mapOverflow, mapPadding, mapPointerEvents, mapPosition, mapShadow, mapSpace, mapStateStyles, mapTextAlign, mapTextColor, mapTextDecorationStyle, mapTextIndent, mapTextTransform, mapTextWrap, mapVerticalAlign, mapWhitespace, mapWidth, mapWordBreak, removeToast, resolveRender, selectionToStrings, switchVariants, toSelection, toggleVariants, useBreakpoint, useCarousel, useDebounce, useInitTheme, useTheme, useToast };
