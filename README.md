# Meu Automóvel

> **"Seu Fiesta. Seu histórico. Seu cuidado."**  
> *Desenvolvido por Guilherme Paicheco Ferreira*

---

## 🚗 Sobre o Projeto

O **Meu Automóvel** é uma central pessoal e assistente inteligente para proprietários do **Ford New Fiesta SE 1.6 TiVCT Flex 2014 (Hatch 5 portas Automático)**.

Construído com arquitetura **100% Offline-First**, o aplicativo roda inteiramente de forma local no dispositivo (Android / Web), sem dependência de internet, Firebase, Supabase ou servidores externos.

---

## ⚠️ Caminho do Projeto no Windows (Recomendação Android Gradle)

Para compilar no Android Studio ou via linha de comando Gradle no Windows sem erros de caracteres não ASCII (evitando acentos como em "Programação"), clone ou posicione o projeto em um caminho limpo, por exemplo:

```
C:\Dev\MeuFiesta
```
ou
```
C:\Projetos\MeuFiesta
```

---

## ✨ Principais Funcionalidades

### 1. 📊 Dashboard Inteligente (Início)
- **Visualização Automotiva Premium**: Render estilizado do Ford Fiesta Preto 5 portas.
- **Métricas em Tempo Real**: Hodômetro atual, nível de combustível com autonomia estimada, consumo médio (km/L) e custo médio por km (R$/km).
- **Próxima Manutenção**: Cartão com indicador de progresso e contagem regressiva por km ou tempo.
- **Saúde do Veículo (8 Subsistemas)**: Motor, Óleo, Arrefecimento, Freios, Pneus, Bateria, Transmissão Powershift e Iluminação com diagnóstico em tempo real.
- **Recomendações "Hoje"**: Ações imediatas prioritárias calculadas localmente.

### 2. ⛽ Gestão e Inteligência de Combustível
- **Recomendação Inteligente**: Algoritmo calibrado para a rotina diária (50 km vias rápidas prefeitura / 20 km morros faculdade) e regra dos 70% com preferência por gasolina aditivada.
- **Gauge de Decisão**: Mostrador visual com ponteiro dinâmico e explicação clara do custo/km e economia mensal.
- **Histórico Completo de Abastecimentos**: Registro rápido (<10 segundos), cálculo automático de km/L, R$/km e filtros por combustível.
- **Gráficos de Análise**: Evolução de consumo (km/L), custo por km e gastos mensais.

### 3. 🔧 Manutenção Preventiva e Uso Severo
- **Cálculo de Dupla Métrica**: Quilometragem ou meses ("o que ocorrer primeiro").
- **Modo Uso Severo**: Intervalos reduzidos configuráveis (ex: óleo a cada 5.000 km / 6 meses).
- **Checklist Técnico**: Passo a passo do que inspecionar em cada revisão.
- **Linha do Tempo de Manutenções**: Histórico de oficinas, peças trocadas e notas de serviço.

### 4. 📖 Manual do Proprietário & Mapa de Fusíveis Offline
- **Busca Textual Instantânea**: Localiza procedimentos, fluidos, lâmpadas e circuitos elétricos offline.
- **Mapa Interativo de Fusíveis**: Diagramas coloridos por amperagem do compartimento do motor, painel interno (porta-luvas) e bateria.
- **Dicionário do Painel**: Gravidade (Urgente / Atenção / Informativo), significado e ações recomendadas para cada luz espia.
- **Guias Rápidos Passo a Passo**: Procedimentos ilustrados com ferramentas necessárias, precauções e referências no manual.

### 5. 📂 Documentos, Pneus, Despesas & Backup
- **Carteira Digital Offline**: Armazenamento seguro de CRLV, CNH, seguro e comprovantes.
- **Pneus e Calibragem Oficial**: Pressões de fábrica para carga normal (31/26 PSI) e carga total (35/41 PSI), estepe (41 PSI) e medição de sulco.
- **Despesas Gerais**: Categorização de impostos (IPVA), seguro, lavagem e manutenção.
- **Backup & Restauração**: Exportação/Importação em ZIP, JSON, planilhas CSV e relatórios completos em PDF com validação de integridade.

---

## 🛠️ Stack Tecnológica

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide React, HTML5 Canvas / SVG.
- **Mobile Engine**: Capacitor 6 (Android nativo).
- **Banco de Dados**: SQLite Local / IndexedDB Storage (`@capacitor-community/sqlite`).
- **Arquivos & Exportação**: JSZip (backup ZIP), jsPDF (relatórios em PDF).
- **Testes**: Vitest.

---

## 🚀 Como Executar e Gerar o APK

### Pré-requisitos:
- Node.js >= 18 e npm >= 9
- JDK 17 (Java 17 JBR)
- Android SDK (API 34)

### 1. Instalação e Testes:
```bash
# Instalar dependências
npm install

# Executar suíte de testes unitários automatizados
npm test

# Gerar build web de produção
npm run build

# Sincronizar assets com o projeto Android
npx cap sync android
```

### 2. Gerar o APK Android (Debug / Release):
```bash
# Acessar a pasta android e executar o Gradle Wrapper:
cd android
./gradlew assembleDebug
```

O arquivo APK compilado será gerado em:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### 3. Abrir no Android Studio:
```bash
npx cap open android
```

---

## 🔒 Privacidade e Segurança

- **100% Local**: Nenhum dado pessoal, placa, chassi ou foto é transmitido para servidores remotos.
- **Sem Rastreamento**: Zero telemetria de terceiros ou publicidade.

---

## 👤 Autor

**Guilherme Paicheco Ferreira**  
Repositório Oficial: [https://github.com/GuiPaicheco/MeuFiesta.git](https://github.com/GuiPaicheco/MeuFiesta.git)

---

## Guia rápido do repositório

Aplicativo de gestão do veículo com histórico, abastecimentos e manutenção; React, TypeScript e Android com Capacitor.

**Contexto:** Aplicativo pessoal.

### Ambiente de desenvolvimento

Requer Node.js e npm. Instale as dependências e inicie o ambiente de desenvolvimento:

```bash
git clone https://github.com/GuiPaicheco/MeuAutomovel.git
cd MeuAutomovel
npm install
npm run dev
```

Consulte o endereço informado pelo servidor no terminal.

| Script | Comando configurado |
| --- | --- |
| `npm run dev` | `vite` |
| `npm run build` | `tsc && vite build` |
| `npm run preview` | `vite preview` |
| `npm run test` | `vitest run` |

Se o projeto usar serviços externos, configure suas próprias variáveis de ambiente antes de executar os fluxos integrados. A instalação das dependências não configura banco, autenticação ou serviços remotos.

Consulte os requisitos e as limitações nas seções acima antes de usar o sistema. Esta atualização revisa a documentação; não representa uma nova validação de execução ou de segurança.
