import { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { ArrowBack, EditOutlined } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { getJogoById } from '../api/jogos';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';

function DetailItem({ label, value }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2.5,
        height: '100%',
        borderRadius: 3,
        bgcolor: 'rgba(248, 250, 252, 0.85)',
      }}
    >
      <Stack spacing={0.75}>
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body1" fontWeight={600}>
          {value || '-'}
        </Typography>
      </Stack>
    </Paper>
  );
}

function JogoDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [jogo, setJogo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadJogo() {
      try {
        setLoading(true);
        setError('');
        const data = await getJogoById(id);

        if (!data) {
          throw new Error('Jogo não encontrado.');
        }

        setJogo(data);
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadJogo();
  }, [id]);

  return (
    <PageContainer>
      <Card sx={{ p: { xs: 3, md: 4 } }}>
        <CardContent sx={{ p: '0 !important' }}>
          <SectionHeader
            title="Mais Informações"
            action={
              <Stack direction="row" spacing={1}>
                <Button variant="text" startIcon={<ArrowBack />} onClick={() => navigate('/')}>
                  Voltar
                </Button>
                <Button
                  variant="contained"
                  startIcon={<EditOutlined />}
                  onClick={() => navigate(`/jogos/${id}/editar`)}
                >
                  Editar
                </Button>
              </Stack>
            }
          />

          {error ? (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          ) : null}

          {loading ? (
            <Stack sx={{ py: 10, alignItems: 'center', justifyContent: 'center' }}>
              <CircularProgress />
            </Stack>
          ) : jogo ? (
            <Stack spacing={3.5}>
              <Stack spacing={1.25}>
                <Chip label={jogo.plataforma} sx={{ alignSelf: 'flex-start' }} />
                <Typography variant="h4">{jogo.titulo}</Typography>
                <Typography color="text.secondary">{jogo.genero}</Typography>
              </Stack>

              <Divider />

              <Grid container spacing={2.5}>
                <Grid item xs={12} md={4}>
                  <DetailItem label="Desenvolvedora" value={jogo.desenvolvedora} />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DetailItem label="Ano de lançamento" value={jogo.ano_lancamento} />
                </Grid>
                <Grid item xs={12} sm={6} md={4}>
                  <DetailItem label="Nota" value={Number(jogo.nota).toFixed(1)} />
                </Grid>
                <Grid item xs={12}>
                  <DetailItem label="Descrição" value={jogo.descricao || 'Sem descricao cadastrada.'} />
                </Grid>
              </Grid>
            </Stack>
          ) : null}
        </CardContent>
      </Card>
    </PageContainer>
  );
}

export default JogoDetailPage;
