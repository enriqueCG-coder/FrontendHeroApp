import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Button,
} from "@mui/material";
import Link from "next/link";
import { Power } from "@/types/power";

interface Props {
  powers: Power[];
  onDelete: (id: number) => void;
}

export default function PowerTable({ powers, onDelete }: Props) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Poder adquirido</TableCell>
          <TableCell>Descripcion</TableCell>
          <TableCell>Héroe</TableCell>
          <TableCell>Acciones</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {powers.map((p) => (
          <TableRow key={p.id}>
            <TableCell>{p.name}</TableCell>
            <TableCell>{p.description}</TableCell>
            <TableCell>{p.heroName}</TableCell>
            <TableCell>
              <Button
                component={Link}
                href={`/powers/edit/${p.id}`}
              >
                Editar
              </Button>
              <Button
                color="error"
                onClick={() => onDelete(p.id)}
              >
                Eliminar
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
