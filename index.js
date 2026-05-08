const { chromium } = require('playwright');

(async () => {

    // abre Edge instalado no Windows
    const browser = await chromium.launch({
    headless: false,
    channel: 'msedge'
    });

    const page = await browser.newPage();

    // =========================
    // LOGIN
    // =========================

    await page.goto('https://compnet.movidesk.com/Account/Login');

    console.log('======================================');
    console.log('Faça login manualmente...');
    console.log('======================================');

    // espera login
    await page.waitForURL('https://compnet.movidesk.com/', {
        timeout: 0
    });

    console.log('Login detectado.');

    // =========================
    // ABRE TELA DE TICKET
    // =========================

    await page.goto('https://compnet.movidesk.com/Ticket/Create');

    await page.waitForLoadState('networkidle');

    console.log('Página de ticket aberta.');

    // pequena pausa
    await page.waitForTimeout(3000);

    // =========================
    // ASSUNTO
    // =========================

    try {

        await page.locator('input[name="Subject"]').fill(
            'Sistema apresenta lentidão no carregamento de páginas.'
        );

        console.log('Assunto preenchido.');

    } catch (e) {

        console.log('Erro ao preencher assunto.');

    }

    // =========================
    // MENSAGEM
    // =========================

    try {

        const editor = page.locator('.fr-element[contenteditable="true"]');

        await editor.click();

        await page.waitForTimeout(500);

        await editor.pressSequentially(`
Ao acessar o sistema SIGO na data de XX/XX/2026, no local XXXXX, foi constatada lentidão considerável no funcionamento do sistema, com tempo estimado de XXXX segundos para carregamento de páginas, bem como para abertura de submenus e carregamento de conteúdos na mesma página após acionamento de botões.`);

        console.log('Mensagem preenchida.');

    } catch (e) {

        console.log('Erro na mensagem.');

    }

    // =========================
    // INSTRUÇÕES DOS DROPDOWNS
    // =========================

    console.log('');
    console.log('======================================');
    console.log('SELECIONE MANUALMENTE OS CAMPOS:');
    console.log('======================================');
    console.log('Serviço: Perícia Técnica');
    console.log('Instituto: IMOL');
    console.log('Categoria: Performance');
    console.log('Classificação: Nível 1 – Problema com impacto');
    console.log('======================================');
    console.log('');

    console.log('Automação finalizada.');
    console.log('');
    console.log('Pressione ENTER para fechar.');

    process.stdin.resume();

    process.stdin.on('data', process.exit.bind(process, 0));

})();