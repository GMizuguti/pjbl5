import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tooltip,
  Typography,
} from '@mui/material';
import { Add, DeleteOutlineOutlined, EditOutlined, VisibilityOutlined } from '@mui/icons-material';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { deleteJogo, listJogos } from '../api/jogos';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';

function JogosListPage() {
  const navigate = useNavigate();
  const [jogos, setJogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  async function loadJogos() {
    try {
      setLoading(true);
      setError('');
      const data = await listJogos();
      setJogos(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadJogos();
  }, []);

  async function handleDelete(id) {
    const confirmed = window.confirm('Deseja realmente excluir este item?');

    if (!confirmed) {
      return;
    }

    try {
      await deleteJogo(id);
      setFeedback('Jogo excluido com sucesso.');
      await loadJogos();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <PageContainer>
      <Card sx={{ p: { xs: 3, md: 4 } }}>
        <SectionHeader
          title="Minha Coleção"
          subtitle="Gustavo Botan Mizuguti"
          action={
            <Button
              component={RouterLink}
              to="/jogos/novo"
              variant="contained"
              startIcon={<Add />}
            >
              Novo jogo
            </Button>
          }
        />

        {feedback ? (
          <Alert severity="success" onClose={() => setFeedback('')} sx={{ mb: 3 }}>
            {feedback}
          </Alert>
        ) : null}

        {error ? (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        ) : null}

        {loading ? (
          <Stack sx={{ py: 10, alignItems: 'center', justifyContent: 'center' }}>
            <CircularProgress />
          </Stack>
        ) : jogos.length === 0 ? (
          <Paper
            variant="outlined"
            sx={{
              p: 5,
              textAlign: 'center',
              borderStyle: 'dashed',
              borderColor: 'divider',
            }}
          >
            <Typography variant="h6" sx={{ mb: 1 }}>
              Nenhum jogo encontrado
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Cadastre o primeiro item para preencher a listagem.
            </Typography>
            <Button component={RouterLink} to="/jogos/novo" variant="contained">
              Cadastrar jogo
            </Button>
          </Paper>
        ) : (
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 1 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Título</TableCell>
                  <TableCell>Gênero</TableCell>
                  <TableCell>Plataforma</TableCell>
                  <TableCell>Ano</TableCell>
                  <TableCell>Nota</TableCell>
                  <TableCell align="right">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {jogos.map((jogo) => (
                  <TableRow hover key={jogo.id}>
                    <TableCell>
                      <Stack spacing={0.75}>
                        <Typography fontWeight={600}>{jogo.titulo}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {jogo.desenvolvedora}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>{jogo.genero}</TableCell>
                    <TableCell>
                      <Chip label={jogo.plataforma} size="small" />
                    </TableCell>
                    <TableCell>{jogo.ano_lancamento}</TableCell>
                    <TableCell>{Number(jogo.nota).toFixed(1)}</TableCell>
                    <TableCell align="right">
                      <Box sx={{ display: 'inline-flex', gap: 0.5 }}>
                        <Tooltip title="Visualizar">
                          <IconButton onClick={() => navigate(`/jogos/${jogo.id}`)}>
                            <VisibilityOutlined />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Editar">
                          <IconButton onClick={() => navigate(`/jogos/${jogo.id}/editar`)}>
                            <EditOutlined />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Excluir">
                          <IconButton color="error" onClick={() => handleDelete(jogo.id)}>
                            <DeleteOutlineOutlined />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </PageContainer>
  );
}

export default JogosListPage;