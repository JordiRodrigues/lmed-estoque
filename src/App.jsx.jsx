import React, { useState, useRef } from 'react';

export default function EstoqueAvancado() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [produtos, setProdutos] = useState([
    { id: 1, nome: 'Dipirona 500mg/ml', codigo: 'DIP001', unidade: 'AMP', estoque: 450, minimo: 100, preco: 12.50 },
    { id: 2, nome: 'Cefalosporina 1G', codigo: 'CEF001', unidade: 'AMP', estoque: 180, minimo: 200, preco: 45.00 },
    { id: 3, nome: 'Soro Fisiológico 100ML', codigo: 'SOR001', unidade: 'FRS', estoque: 768, minimo: 300, preco: 8.90 },
    { id: 4, nome: 'Seringas 10ML', codigo: 'SIR001', unidade: 'UNID', estoque: 3000, minimo: 500, preco: 0.85 },
    { id: 5, nome: 'Cateter GELCO Nº20', codigo: 'CAT001', unidade: 'UNID', estoque: 450, minimo: 300, preco: 22.50 },
  ]);

  const [movimentacoes, setMovimentacoes] = useState([
    { id: 1, data: '08/07/2026 14:32', tipo: 'Entrada', produto: 'Dipirona 500mg/ml', quantidade: 400, motivo: 'NF-123456', usuario: 'João Silva' },
    { id: 2, data: '07/07/2026 10:15', tipo: 'Saída', produto: 'Cefalosporina 1G', quantidade: 200, motivo: 'Lote 001', usuario: 'Maria Santos' },
    { id: 3, data: '06/07/2026 09:45', tipo: 'Entrada', produto: 'Soro Fisiológico 100ML', quantidade: 768, motivo: 'NF-123455', usuario: 'João Silva' },
  ]);

  const [filtroUnidade, setFiltroUnidade] = useState('Todos');
  const [novoP, setNovoP] = useState({ nome: '', codigo: '', unidade: 'AMP', minimo: 100, preco: 0 });
  const [entrada, setEntrada] = useState({ produto: '', quantidade: 0, nf: '' });
  const [saida, setSaida] = useState({ produto: '', quantidade: 0, lote: '' });
  const fileInputRef = useRef(null);

  const unidades = ['AMP', 'FRS', 'UNID', 'PCT', 'CX'];
  const produtosFiltrados = filtroUnidade === 'Todos' ? produtos : produtos.filter(p => p.unidade === filtroUnidade);
  const alertas = produtos.filter(p => p.estoque <= p.minimo);
  const criticos = produtos.filter(p => p.estoque <= p.minimo * 0.5);
  const totalValor = produtos.reduce((acc, p) => acc + (p.estoque * p.preco), 0);

  const adicionarProduto = () => {
    if (novoP.nome && novoP.codigo) {
      const novoProduto = {
        id: Math.max(...produtos.map(p => p.id), 0) + 1,
        ...novoP,
        estoque: 0,
      };
      setProdutos([...produtos, novoProduto]);
      setNovoP({ nome: '', codigo: '', unidade: 'AMP', minimo: 100, preco: 0 });
      alert('✓ Produto cadastrado com sucesso!');
    }
  };

  const registrarEntrada = () => {
    if (entrada.produto && entrada.quantidade > 0 && entrada.nf) {
      const novaMovimentacao = {
        id: movimentacoes.length + 1,
        data: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR'),
        tipo: 'Entrada',
        produto: entrada.produto,
        quantidade: entrada.quantidade,
        motivo: `NF-${entrada.nf}`,
        usuario: 'Usuário Atual',
      };
      setMovimentacoes([...movimentacoes, novaMovimentacao]);
      
      setProdutos(produtos.map(p => 
        p.nome === entrada.produto ? { ...p, estoque: p.estoque + entrada.quantidade } : p
      ));
      
      setEntrada({ produto: '', quantidade: 0, nf: '' });
      alert('✓ Entrada registrada com sucesso!');
    }
  };

  const registrarSaida = () => {
    if (saida.produto && saida.quantidade > 0 && saida.lote) {
      const novaMovimentacao = {
        id: movimentacoes.length + 1,
        data: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR'),
        tipo: 'Saída',
        produto: saida.produto,
        quantidade: saida.quantidade,
        motivo: `Lote-${saida.lote}`,
        usuario: 'Usuário Atual',
      };
      setMovimentacoes([...movimentacoes, novaMovimentacao]);
      
      setProdutos(produtos.map(p => 
        p.nome === saida.produto ? { ...p, estoque: Math.max(0, p.estoque - saida.quantidade) } : p
      ));
      
      setSaida({ produto: '', quantidade: 0, lote: '' });
      alert('✓ Saída registrada com sucesso!');
    }
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      alert(`✓ Arquivo "${file.name}" importado!\n\nEm produção, o sistema processaria automaticamente os dados do Excel/PDF.`);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '24px',
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    },
    wrapper: {
      maxWidth: '1400px',
      margin: '0 auto',
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '40px 32px',
      borderRadius: '16px',
      marginBottom: '32px',
      boxShadow: '0 10px 30px rgba(102, 126, 234, 0.2)',
    },
    headerTitle: {
      margin: '0 0 8px 0',
      fontSize: '32px',
      fontWeight: '700',
      letterSpacing: '-0.5px',
    },
    headerSubtitle: {
      margin: 0,
      fontSize: '14px',
      opacity: 0.9,
      fontWeight: '400',
    },
    tabContainer: {
      display: 'flex',
      gap: '8px',
      marginBottom: '32px',
      flexWrap: 'wrap',
      borderBottom: '1px solid rgba(0,0,0,0.08)',
      paddingBottom: '16px',
    },
    tabButton: (isActive) => ({
      padding: '12px 20px',
      border: 'none',
      background: isActive ? '#667eea' : 'transparent',
      color: isActive ? 'white' : '#666',
      borderRadius: '8px 8px 0 0',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: isActive ? '600' : '500',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    }),
    card: {
      background: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      border: '1px solid rgba(0,0,0,0.05)',
      marginBottom: '24px',
    },
    metricsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
      gap: '20px',
      marginBottom: '24px',
    },
    metric: (color) => ({
      background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
      padding: '24px',
      borderRadius: '12px',
      border: `1px solid ${color}30`,
    }),
    metricLabel: {
      fontSize: '12px',
      color: '#999',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '8px',
      fontWeight: '600',
    },
    metricValue: {
      fontSize: '32px',
      fontWeight: '700',
      color: '#1a1a1a',
      margin: 0,
    },
    alertaCritico: {
      background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
      color: 'white',
      padding: '20px 24px',
      borderRadius: '12px',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'start',
      gap: '16px',
    },
    alertaAviso: {
      background: 'linear-gradient(135deg, #ffc107 0%, #ff9800 100%)',
      color: 'white',
      padding: '20px 24px',
      borderRadius: '12px',
      marginBottom: '24px',
      display: 'flex',
      alignItems: 'start',
      gap: '16px',
    },
    alertIcon: {
      fontSize: '24px',
      flexShrink: 0,
    },
    alertContent: {
      flex: 1,
    },
    alertTitle: {
      margin: '0 0 12px 0',
      fontSize: '16px',
      fontWeight: '600',
    },
    alertItem: {
      background: 'rgba(255,255,255,0.15)',
      padding: '12px',
      borderRadius: '8px',
      marginBottom: '8px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backdropFilter: 'blur(10px)',
      fontSize: '13px',
    },
    tableContainer: {
      overflowX: 'auto',
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      fontSize: '13px',
    },
    thead: {
      background: '#f8f9fa',
      borderBottom: '2px solid #e9ecef',
    },
    th: {
      padding: '16px',
      textAlign: 'left',
      fontWeight: '600',
      color: '#495057',
    },
    td: {
      padding: '16px',
      borderBottom: '1px solid #e9ecef',
      color: '#333',
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '14px',
      marginBottom: '16px',
      boxSizing: 'border-box',
      fontFamily: 'inherit',
    },
    select: {
      width: '100%',
      padding: '12px 16px',
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '14px',
      marginBottom: '16px',
      boxSizing: 'border-box',
      fontFamily: 'inherit',
      background: 'white',
    },
    button: (variant) => {
      const variants = {
        primary: { bg: '#667eea', color: 'white' },
        success: { bg: '#28a745', color: 'white' },
        danger: { bg: '#dc3545', color: 'white' },
        secondary: { bg: '#f0f0f0', color: '#333' },
      };
      const v = variants[variant] || variants.primary;
      return {
        padding: '12px 24px',
        border: 'none',
        background: v.bg,
        color: v.color,
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        width: '100%',
      };
    },
    badge: (type) => {
      const cores = {
        'AMP': { bg: '#e3f2fd', text: '#1976d2', border: '#90caf9' },
        'FRS': { bg: '#f3e5f5', text: '#7b1fa2', border: '#ce93d8' },
        'UNID': { bg: '#e8f5e9', text: '#388e3c', border: '#81c784' },
        'PCT': { bg: '#fff3e0', text: '#f57c00', border: '#ffb74d' },
        'CX': { bg: '#fce4ec', text: '#c2185b', border: '#f48fb1' },
      };
      const cor = cores[type] || cores['UNID'];
      return {
        display: 'inline-block',
        padding: '6px 12px',
        borderRadius: '6px',
        background: cor.bg,
        color: cor.text,
        fontSize: '11px',
        fontWeight: '600',
        border: `1px solid ${cor.border}`,
        textTransform: 'uppercase',
        letterSpacing: '0.3px',
      };
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <span style={{ fontSize: '28px' }}>📦</span>
            <h1 style={styles.headerTitle}>L MED Estoque Pro</h1>
          </div>
          <p style={styles.headerSubtitle}>
            Sistema avançado com nota fiscal, importação de lotes e alertas críticos
          </p>
        </div>

        {/* Tabs */}
        <div style={styles.tabContainer}>
          {[
            { id: 'dashboard', label: 'Dashboard', icon: '📊' },
            { id: 'cadastro', label: 'Cadastro Produtos', icon: '➕' },
            { id: 'entrada', label: 'Entrada (NF)', icon: '📄' },
            { id: 'saida', label: 'Saída (Lotes)', icon: '📋' },
            { id: 'relatorios', label: 'Relatórios', icon: '📈' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={styles.tabButton(activeTab === tab.id)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <>
            {/* Métricas */}
            <div style={styles.metricsGrid}>
              <div style={styles.metric('#667eea')}>
                <div style={styles.metricLabel}>Total de Produtos</div>
                <p style={styles.metricValue}>{produtos.length}</p>
              </div>
              <div style={styles.metric('#28a745')}>
                <div style={styles.metricLabel}>Valor Total em Estoque</div>
                <p style={styles.metricValue}>R$ {(totalValor).toLocaleString('pt-BR', { maximumFractionDigits: 0 })}</p>
              </div>
              <div style={styles.metric('#ffc107')}>
                <div style={styles.metricLabel}>Alertas (Baixo Estoque)</div>
                <p style={styles.metricValue}>{alertas.length}</p>
              </div>
              <div style={styles.metric('#dc3545')}>
                <div style={styles.metricLabel}>Críticos (Reposição Urgente)</div>
                <p style={styles.metricValue}>{criticos.length}</p>
              </div>
            </div>

            {/* Alertas Críticos */}
            {criticos.length > 0 && (
              <div style={styles.alertaCritico}>
                <div style={styles.alertIcon}>🚨</div>
                <div style={styles.alertContent}>
                  <h3 style={styles.alertTitle}>
                    ⚠️ {criticos.length} {criticos.length === 1 ? 'Produto' : 'Produtos'} em Nível CRÍTICO
                  </h3>
                  <div>
                    {criticos.map(p => (
                      <div key={p.id} style={styles.alertItem}>
                        <span><strong>{p.nome}</strong></span>
                        <strong>{p.estoque} / {p.minimo} {p.unidade} - REPOR IMEDIATAMENTE!</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Alertas de Baixo Estoque */}
            {alertas.length > criticos.length && (
              <div style={styles.alertaAviso}>
                <div style={styles.alertIcon}>⚠️</div>
                <div style={styles.alertContent}>
                  <h3 style={styles.alertTitle}>
                    {alertas.length - criticos.length} {alertas.length - criticos.length === 1 ? 'Produto' : 'Produtos'} com Estoque Baixo
                  </h3>
                  <div>
                    {alertas.filter(p => p.estoque > p.minimo * 0.5).map(p => (
                      <div key={p.id} style={styles.alertItem}>
                        <span>{p.nome}</span>
                        <strong>{p.estoque} / {p.minimo} {p.unidade}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Filtro por Unidade */}
            <div style={styles.card}>
              <h2 style={{ margin: '0 0 20px 0', fontSize: '16px', fontWeight: '600' }}>Filtrar por Tipo de Unidade</h2>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <button
                  onClick={() => setFiltroUnidade('Todos')}
                  style={{
                    padding: '10px 16px',
                    border: filtroUnidade === 'Todos' ? 'none' : '1px solid #ddd',
                    background: filtroUnidade === 'Todos' ? '#667eea' : '#f5f5f5',
                    color: filtroUnidade === 'Todos' ? 'white' : '#333',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    fontWeight: '500',
                  }}
                >
                  Todos ({produtos.length})
                </button>
                {unidades.map(u => {
                  const count = produtos.filter(p => p.unidade === u).length;
                  return (
                    <button
                      key={u}
                      onClick={() => setFiltroUnidade(u)}
                      style={{
                        padding: '10px 16px',
                        border: filtroUnidade === u ? 'none' : '1px solid #ddd',
                        background: filtroUnidade === u ? '#667eea' : '#f5f5f5',
                        color: filtroUnidade === u ? 'white' : '#333',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '500',
                      }}
                    >
                      {u} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Tabela de Produtos */}
              <div style={styles.tableContainer}>
                <table style={styles.table}>
                  <thead style={styles.thead}>
                    <tr>
                      <th style={styles.th}>Código</th>
                      <th style={styles.th}>Produto</th>
                      <th style={styles.th}>Unidade</th>
                      <th style={styles.th}>Estoque</th>
                      <th style={styles.th}>Mínimo</th>
                      <th style={styles.th}>Status</th>
                      <th style={styles.th}>Preço Unit.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {produtosFiltrados.map(p => {
                      let status = '✓ OK';
                      let statusColor = '#28a745';
                      if (p.estoque <= p.minimo * 0.5) {
                        status = '🚨 CRÍTICO';
                        statusColor = '#dc3545';
                      } else if (p.estoque <= p.minimo) {
                        status = '⚠️ BAIXO';
                        statusColor = '#ffc107';
                      }
                      return (
                        <tr key={p.id} style={{ transition: 'all 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8f9fa'} onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                          <td style={styles.td}><strong>{p.codigo}</strong></td>
                          <td style={styles.td}>{p.nome}</td>
                          <td style={styles.td}><span style={styles.badge(p.unidade)}>{p.unidade}</span></td>
                          <td style={styles.td}><strong>{p.estoque}</strong></td>
                          <td style={styles.td}>{p.minimo}</td>
                          <td style={{ ...styles.td, color: statusColor, fontWeight: '600' }}>{status}</td>
                          <td style={styles.td}>R$ {p.preco.toFixed(2)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* CADASTRO DE PRODUTOS */}
        {activeTab === 'cadastro' && (
          <div style={{ ...styles.card, maxWidth: '600px' }}>
            <h2 style={{ margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600' }}>Cadastrar Novo Produto</h2>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Nome do Produto
              </label>
              <input 
                type="text" 
                placeholder="Ex: Dipirona 500mg/ml"
                value={novoP.nome}
                onChange={(e) => setNovoP({ ...novoP, nome: e.target.value })}
                style={styles.input}
              />

              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Código do Produto
              </label>
              <input 
                type="text" 
                placeholder="Ex: DIP001"
                value={novoP.codigo}
                onChange={(e) => setNovoP({ ...novoP, codigo: e.target.value })}
                style={styles.input}
              />

              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Tipo de Unidade
              </label>
              <select 
                value={novoP.unidade}
                onChange={(e) => setNovoP({ ...novoP, unidade: e.target.value })}
                style={styles.select}
              >
                {unidades.map(u => <option key={u}>{u}</option>)}
              </select>

              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Estoque Mínimo
              </label>
              <input 
                type="number" 
                placeholder="Ex: 100"
                value={novoP.minimo}
                onChange={(e) => setNovoP({ ...novoP, minimo: parseInt(e.target.value) || 0 })}
                style={styles.input}
              />

              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Preço Unitário (R$)
              </label>
              <input 
                type="number" 
                placeholder="Ex: 12.50"
                step="0.01"
                value={novoP.preco}
                onChange={(e) => setNovoP({ ...novoP, preco: parseFloat(e.target.value) || 0 })}
                style={styles.input}
              />

              <button style={styles.button('primary')} onClick={adicionarProduto}>
                ➕ Cadastrar Produto
              </button>

              <p style={{ marginTop: '16px', fontSize: '12px', color: '#999' }}>
                ✓ Unidades disponíveis: AMP (Ampola), FRS (Frasco), UNID (Unidade), PCT (Pacote), CX (Caixa)
              </p>
            </div>
          </div>
        )}

        {/* ENTRADA POR NOTA FISCAL */}
        {activeTab === 'entrada' && (
          <div style={{ ...styles.card, maxWidth: '600px' }}>
            <h2 style={{ margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600' }}>📄 Registrar Entrada por Nota Fiscal</h2>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Número da Nota Fiscal
              </label>
              <input 
                type="text" 
                placeholder="Ex: 123456"
                value={entrada.nf}
                onChange={(e) => setEntrada({ ...entrada, nf: e.target.value })}
                style={styles.input}
              />

              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Produto
              </label>
              <select 
                value={entrada.produto}
                onChange={(e) => setEntrada({ ...entrada, produto: e.target.value })}
                style={styles.select}
              >
                <option>Selecione um produto...</option>
                {produtos.map(p => (
                  <option key={p.id}>{p.nome}</option>
                ))}
              </select>

              <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                Quantidade
              </label>
              <input 
                type="number" 
                placeholder="Ex: 100"
                value={entrada.quantidade}
                onChange={(e) => setEntrada({ ...entrada, quantidade: parseInt(e.target.value) || 0 })}
                style={styles.input}
              />

              <button style={styles.button('success')} onClick={registrarEntrada}>
                ✓ Registrar Entrada
              </button>

              <div style={{ marginTop: '24px', padding: '16px', background: '#f0f4ff', borderRadius: '8px' }}>
                <p style={{ margin: 0, fontSize: '12px', color: '#667eea', fontWeight: '500' }}>
                  💡 Dica: Todas as entradas são registradas com número de NF para rastreamento completo.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* SAÍDA POR LOTES (EXCEL/PDF) */}
        {activeTab === 'saida' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {/* Importar Lote */}
            <div style={styles.card}>
              <h2 style={{ margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600' }}>📋 Importar Lote (Excel/PDF)</h2>
              <div style={{ padding: '32px 16px', textAlign: 'center', border: '2px dashed #667eea', borderRadius: '8px', background: '#f7f9ff', cursor: 'pointer' }} onClick={() => fileInputRef.current?.click()}>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>📁</div>
                <p style={{ margin: 0, fontSize: '14px', color: '#667eea', fontWeight: '600' }}>
                  Clique para enviar arquivo
                </p>
                <p style={{ margin: '8px 0 0 0', fontSize: '12px', color: '#999' }}>
                  ou arraste Excel/PDF aqui
                </p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleUpload}
                accept=".xlsx,.xls,.pdf"
                style={{ display: 'none' }}
              />
              <p style={{ marginTop: '16px', fontSize: '11px', color: '#999' }}>
                ✓ Formatos aceitos: Excel (.xlsx, .xls) e PDF<br/>
                ✓ A planilha deve conter colunas: Produto, Quantidade
              </p>
            </div>

            {/* Registro Manual */}
            <div style={styles.card}>
              <h2 style={{ margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600' }}>⬆️ Registrar Saída Manual</h2>
              <div>
                <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                  Produto
                </label>
                <select 
                  value={saida.produto}
                  onChange={(e) => setSaida({ ...saida, produto: e.target.value })}
                  style={styles.select}
                >
                  <option>Selecione um produto...</option>
                  {produtos.map(p => (
                    <option key={p.id}>{p.nome}</option>
                  ))}
                </select>

                <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                  Quantidade
                </label>
                <input 
                  type="number" 
                  placeholder="Ex: 50"
                  value={saida.quantidade}
                  onChange={(e) => setSaida({ ...saida, quantidade: parseInt(e.target.value) || 0 })}
                  style={styles.input}
                />

                <label style={{ display: 'block', fontSize: '12px', color: '#666', marginBottom: '8px', fontWeight: '600' }}>
                  ID do Lote
                </label>
                <input 
                  type="text" 
                  placeholder="Ex: 001"
                  value={saida.lote}
                  onChange={(e) => setSaida({ ...saida, lote: e.target.value })}
                  style={styles.input}
                />

                <button style={styles.button('danger')} onClick={registrarSaida}>
                  ✓ Registrar Saída
                </button>
              </div>
            </div>
          </div>
        )}

        {/* RELATÓRIOS */}
        {activeTab === 'relatorios' && (
          <div style={styles.card}>
            <h2 style={{ margin: '0 0 24px 0', fontSize: '18px', fontWeight: '600' }}>📈 Histórico de Movimentações</h2>
            <div style={styles.tableContainer}>
              <table style={styles.table}>
                <thead style={styles.thead}>
                  <tr>
                    <th style={styles.th}>Data/Hora</th>
                    <th style={styles.th}>Tipo</th>
                    <th style={styles.th}>Produto</th>
                    <th style={styles.th}>Quantidade</th>
                    <th style={styles.th}>Referência</th>
                    <th style={styles.th}>Usuário</th>
                  </tr>
                </thead>
                <tbody>
                  {movimentacoes.map(m => (
                    <tr key={m.id} style={{ transition: 'all 0.2s ease' }} onMouseEnter={(e) => e.currentTarget.style.background = '#f8f9fa'} onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                      <td style={styles.td}>{m.data}</td>
                      <td style={styles.td}>
                        <span style={{ display: 'inline-block', padding: '4px 8px', borderRadius: '4px', background: m.tipo === 'Entrada' ? '#d4edda' : '#f8d7da', color: m.tipo === 'Entrada' ? '#155724' : '#721c24', fontSize: '11px', fontWeight: '600' }}>
                          {m.tipo}
                        </span>
                      </td>
                      <td style={styles.td}>{m.produto}</td>
                      <td style={styles.td}><strong>±{m.quantidade}</strong></td>
                      <td style={styles.td}><code style={{ background: '#f5f5f5', padding: '4px 8px', borderRadius: '4px', fontSize: '11px' }}>{m.motivo}</code></td>
                      <td style={styles.td}>{m.usuario}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}