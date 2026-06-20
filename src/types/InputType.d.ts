type InputType = {
    name: string
    id: string
    label: string
    value?: string
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

type InputOptionsType = {
    value: string
    label: string
    default?: boolean
}

export type InputTextType = InputType

export type InputNumberType = InputType & {
    min?: number
    max?: number
}

export type InputRangeType = InputType & {
    min?: number
    max?: number
}

export type InputSelectType = InputType & {
    onChange?: SelectProps<string>['onChange']
    options: Array<InputOptionsType>
}

export type InputCheckboxType = InputType & {
    value?: boolean
    default?: boolean
}

export type InputTableType = InputType & {
    columns: Array<{
        name: string
        label: string,
        type: string
        options?: Array<InputOptionsType>
    }>
}

export type InputTextareaType = InputType