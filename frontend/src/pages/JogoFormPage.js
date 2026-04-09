import { useEffect, useState } from 'react';
import { Alert, Button, Card, CardContent, CircularProgress, Stack } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { createJogo, getJogoById, updateJogo } from '../api/jogos';
import JogoForm from '../components/JogoForm';
import PageContainer from '../components/PageContainer';
import SectionHeader from '../components/SectionHeader';

const initialValues = {
  titulo: '',
  genero: '',
  plataforma: '',
  ano_lancamento: '',
  desenvolvedora: '',
  nota: '',
  descricao: '',
};

function JogoFormPage({ mode }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = mode === 'edit';
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(isEditMode);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    async function loadJogo() {
      try {
        setLoading(true);
        setError('');
        const jogo = await getJogoById(id);

        if (!jogo) {
          throw new Error('Jogo nao encontrado.');
        }

        setValues({
          titulo: jogo.titulo || '',
          genero: jogo.genero || '',
          plataforma: jogo.plataforma || '',
          ano_lancamento: jogo.ano_lancamento || '',
          desenvolvedora: jogo.desenvolvedora || '',
          nota: jogo.nota || '',
          descricao: jogo.descricao || '',
        });
      } catch (requestError) {
        setError(requestError.message);
      } finally {
        setLoading(false);
      }
    }

    loadJogo();
  }, [id, isEditMode]);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setError('');

      if (isEditMode) {
        await updateJogo(id, values);
      } else {
        await createJogo(values);
      }

      navigate('/');
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <PageContainer>
      <Card sx={{ p: { xs: 3, md: 4 } }}>
        <CardContent sx={{ p: '0 !important' }}>
          <SectionHeader
            title={isEditMode ? 'Editar Informações do jogo' : 'Cadastrar novo jogo'}
            action={
              <Button variant="text" startIcon={<ArrowBack />} onClick={() => navigate('/')}>
                Voltar
              </Button>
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
          ) : (
            <JogoForm
              values={values}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onCancel={() => navigate('/')}
              submitting={saving}
              submitLabel={saving ? 'Salvando...' : isEditMode ? 'Salvar alterações' : 'Cadastrar jogo'}
            />
          )}
        </CardContent>
      </Card>
    </PageContainer>
  );
}

export default JogoFormPage;
