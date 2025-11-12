const fs = require('node:fs');
const path = require('node:path');
const bip39 = require('bip39');
const { BIP32Factory } = require('bip32');
const ecc = require('tiny-secp256k1');
const bitcoin = require('bitcoinjs-lib');

const bip32 = BIP32Factory(ecc);

/**
 * Generates a Bitcoin HD wallet in the selected network.
 * Defaults to testnet, but accepts "mainnet" as an optional CLI argument.
 */
function getNetwork() {
  const arg = process.argv[2];
  if (!arg || arg.toLowerCase() === 'testnet') {
    return { name: 'testnet', value: bitcoin.networks.testnet };
  }

  if (arg.toLowerCase() === 'mainnet') {
    return { name: 'mainnet', value: bitcoin.networks.bitcoin };
  }

  console.warn(
    `Rede "${arg}" não reconhecida. Utilize "testnet" ou "mainnet". Caindo para testnet.`
  );
  return { name: 'testnet', value: bitcoin.networks.testnet };
}

function generateWallet() {
  const { name: networkName, value: network } = getNetwork();

  // Standard BIP49 path for P2SH wrapped SegWit accounts.
  const derivationPath =
    network === bitcoin.networks.bitcoin ? `m/49'/0'/0'/0` : `m/49'/1'/0'/0`;

  const mnemonic = bip39.generateMnemonic();
  const seed = bip39.mnemonicToSeedSync(mnemonic);

  const root = bip32.fromSeed(seed, network);
  const account = root.derivePath(derivationPath);
  const node = account.derive(0);

  const payment = bitcoin.payments.p2sh({
    redeem: bitcoin.payments.p2wpkh({
      pubkey: node.publicKey,
      network,
    }),
    network,
  });

  const wallet = {
    network: networkName,
    derivationPath,
    address: payment.address,
    publicKey: Buffer.from(node.publicKey).toString('hex'),
    privateKeyWIF: node.toWIF(),
    mnemonic,
    createdAt: new Date().toISOString(),
  };

  console.log('=== Carteira HD gerada ===');
  console.log(`Rede: ${wallet.network}`);
  console.log(`Path derivação: ${wallet.derivationPath}`);
  console.log(`Endereço: ${wallet.address}`);
  console.log(`Chave pública: ${wallet.publicKey}`);
  console.log(`Chave privada (WIF): ${wallet.privateKeyWIF}`);
  console.log(`Seed (mnemonic): ${wallet.mnemonic}`);

  persistWallet(wallet);

  return wallet;
}

function persistWallet(wallet) {
  const dir = path.resolve(__dirname, '..', 'wallets', wallet.network);
  fs.mkdirSync(dir, { recursive: true });

  const filename = `${wallet.createdAt.replace(/[:.]/g, '-')}.json`;
  const filePath = path.join(dir, filename);

  fs.writeFileSync(filePath, JSON.stringify(wallet, null, 2));

  console.log(`Arquivo salvo em: ${path.relative(process.cwd(), filePath)}`);
}

generateWallet();

