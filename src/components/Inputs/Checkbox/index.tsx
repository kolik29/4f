import { Checkbox, FormControlLabel } from "@mui/material"
import type { InputCheckboxType } from "../../../types/InputType"

const InputCheckbox = ({name, id, label}: InputCheckboxType) => {
    return (
        <>
            <FormControlLabel
                control={<Checkbox
                    name={name}
                    id={id}
                />}
                label={label}
            />
        </>
    )
}

export default InputCheckbox