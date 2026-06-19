import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography, IconButton } from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import AddIcon from "@mui/icons-material/Add"
import type { InputTableType } from "../../../types/InputType"
import Grid from "@mui/material/Grid" 
import { useState } from "react"
import InputText from "../Text"
import InputNumber from "../Number"
import InputSelect from "../Select"
import { WEAPON_TYPES } from "../../../constants/weapons"

const createEmptyForm = (columns: any[]) => {
    return columns.reduce((acc, col) => {
        acc[col.name] = col.type === "number" ? "" : "";
        return acc;
    }, {} as Record<string, any>);
};

const InputTable = ({ name, id, label, addButtonLabel, columns }: InputTableType) => {
    const [open, setOpen] = useState(false);
    const [rows, setRows] = useState<Record<string, any>[]>([]);
    const [formData, setFormData] = useState<Record<string, any>>(() => createEmptyForm(columns));

    const handleInputChange = (columnName: string, value: any) => {
        setFormData((prev) => ({
            ...prev,
            [columnName]: value,
        }));
    };

    const handleClose = () => {
        setOpen(false);
        setFormData(createEmptyForm(columns));
    };

    const handleSave = () => {
        setRows((prev) => [...prev, { ...formData, _id: Date.now() }]);
        handleClose();
    };

    const handleDeleteRow = (indexToDelete: number) => {
        setRows((prev) => prev.filter((_, index) => index !== indexToDelete));
    };

    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                    <Typography gutterBottom>{label}</Typography>
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <TableContainer id={id}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    {columns.map((column) => (
                                        <TableCell key={column.name}>{column.label}</TableCell>
                                    ))}
                                    <TableCell align="right">Действия</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {rows.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={columns.length + 1} align="center">
                                            <Typography color="text.secondary">Нет данных. Нажмите <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
                                                <AddIcon />
                                            </Button></Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    rows.map((row, rowIndex) => (
                                        <TableRow key={row._id || rowIndex}>
                                            {columns.map((column) => {
                                                const selectedValue = row[column.name];

                                                if (column.type === "select") {
                                                    const selectedOption = WEAPON_TYPES.find((type) => type.value === selectedValue);

                                                    return <TableCell key={column.name}>
                                                        {selectedOption ? selectedOption.label : ""}
                                                    </TableCell>
                                                }

                                                return <TableCell key={column.name}>
                                                    {row[column.name]}
                                                </TableCell>
                                            })}
                                            <TableCell align="right">
                                                <IconButton color="error" onClick={() => handleDeleteRow(rowIndex)}>
                                                    <DeleteIcon />
                                                </IconButton>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <Button variant="contained" color="primary" onClick={() => setOpen(true)}>
                        <AddIcon />
                    </Button>
                </Grid>
            </Grid>

            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>Добавить "{label}"</DialogTitle>
                <DialogContent sx={{ pt: 1 }}>
                    <Grid container spacing={2}>
                        {columns.map((column) => {
                            const commonProps = {
                                name: column.name,
                                id: column.name,
                                label: column.label,
                                value: formData[column.name],
                                onChange: (e: any) => handleInputChange(column.name, e.target.value)
                            };

                            if (column.type === "text") {
                                return (
                                    <Grid size={{ xs: 12 }} key={column.name}>
                                        <InputText {...commonProps} />
                                    </Grid>
                                )
                            } else if (column.type === "number") {
                                return (
                                    <Grid size={{ xs: 12 }} key={column.name}>
                                        <InputNumber {...commonProps} />
                                    </Grid>
                                )
                            } else if (column.type === "select") {
                                if (column.options !== undefined) {
                                    return (
                                        <Grid size={{ xs: 12 }} key={column.name}>
                                            <InputSelect
                                                {...commonProps}
                                                options={column.options}
                                            />
                                        </Grid>
                                    )
                                }
                                return null
                            }
                            return null;
                        })}
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Отмена</Button>
                    <Button variant="contained" color="primary" onClick={handleSave}>Сохранить</Button>
                </DialogActions>
            </Dialog>
        </>
    )
}

export default InputTable
