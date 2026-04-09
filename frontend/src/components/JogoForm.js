import { Box, Button, Stack, TextField, Typography } from '@mui/material';

function JogoForm({ values, onChange, onSubmit, onCancel, submitting, submitLabel }) {
  return (
    <form onSubmit={onSubmit}>
      <Stack spacing={4}>
        <Box>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.75 }}>
            Dados do jogo
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Preencha os seguintes campos:
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gap: 2.5,
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(12, minmax(0, 1fr))',
            },
          }}
        >
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'span 4' } }}>
            <TextField
              fullWidth
              label="Titulo"
              name="titulo"
              value={values.titulo}
              onChange={onChange}
              required
            />
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', sm: 'span 6', md: 'span 2' } }}>
            <TextField
              fullWidth
              label="Gênero"
              name="genero"
              value={values.genero}
              onChange={onChange}
              required
            />
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', sm: 'span 6', md: 'span 3' } }}>
            <TextField
              fullWidth
              label="Plataforma"
              name="plataforma"
              value={values.plataforma}
              onChange={onChange}
              required
            />
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'span 3' } }}>
            <TextField
              fullWidth
              label="Desenvolvedora"
              name="desenvolvedora"
              value={values.desenvolvedora}
              onChange={onChange}
              required
            />
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', sm: 'span 6', md: 'span 2' } }}>
            <TextField
              fullWidth
              label="Ano"
              name="ano_lancamento"
              type="number"
              value={values.ano_lancamento}
              onChange={onChange}
              required
            />
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', sm: 'span 6', md: 'span 2' } }}>
            <TextField
              fullWidth
              label="Nota"
              name="nota"
              type="number"
              inputProps={{ min: 0, max: 10, step: 0.1 }}
              value={values.nota}
              onChange={onChange}
              required
            />
          </Box>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'span 8' } }}>
            <TextField
              fullWidth
              label="Descrição"
              name="descricao"
              value={values.descricao}
              onChange={onChange}
              multiline
              minRows={4}
            />
          </Box>
          <Box
            sx={{
              gridColumn: { xs: '1 / -1', md: 'span 4' },
              display: 'flex',
              alignItems: { xs: 'stretch', md: 'flex-end' },
            }}
          >
            <Stack direction="row" spacing={1.5} sx={{ width: '100%', flexWrap: 'wrap' }}>
              <Button type="submit" variant="contained" disabled={submitting}>
                {submitLabel}
              </Button>
              <Button type="button" variant="outlined" onClick={onCancel} disabled={submitting}>
                Cancelar
              </Button>
            </Stack>
          </Box>
        </Box>
      </Stack>
    </form>
  );
}

export default JogoForm;
