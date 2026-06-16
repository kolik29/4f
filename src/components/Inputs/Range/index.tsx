import { Slider, Typography } from "@mui/material"

const InputRange = ({id, label}: {id: string, label: string}) => {
    return (
        <>
            <Typography id={id} gutterBottom>
                {label}
            </Typography>
            <Slider
                size="small"
                defaultValue={5}
                aria-label="Small"
                valueLabelDisplay="auto"
                step={1}
                min={1}
                max={10}
                aria-labelledby={id}
            />
        </>
    )
}

export default InputRange