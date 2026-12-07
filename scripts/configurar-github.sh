#!/usr/bin/env bash
# Prepara o repositório da disciplina no GitHub para a turma de um ano:
# etiquetas (da turma, dos encontros e das squads), marcos (trimestres) e proteção da main.
# Lê as squads e as datas dos trimestres de turmas/<ano>/turma.json.
# Requer o GitHub CLI (https://cli.github.com) autenticado com: gh auth login
# Uso: bash scripts/configurar-github.sh ORGANIZACAO/programacao-clientes-web 2027
set -euo pipefail
REPO="${1:?Informe o repositório, ex.: minha-escola/programacao-clientes-web}"
ANO="${2:?Informe o ano da turma, ex.: 2027}"
TURMA="turmas/$ANO/turma.json"
[ -f "$TURMA" ] || { echo "Não encontrei $TURMA. Crie a pasta da turma a partir de turmas/_modelo/."; exit 1; }
json() { node -e "const t=require('./$TURMA'); console.log($1)"; }

echo "Criando etiquetas…"
etiqueta() { gh label create "$1" --repo "$REPO" --color "$2" --description "$3" --force; }
etiqueta "ticket"        "1d76db" "Tarefa da fábrica (história de usuário)"
etiqueta "bug"           "d73a4a" "Algo não funciona como deveria"
etiqueta "caixa"         "0e8a16" "Caixa de ferramentas"
etiqueta "nova-funcao"   "5ebd3e" "Proposta de função para a caixa"
etiqueta "revisao"       "fbca04" "Precisa de revisão de código"
etiqueta "boa-primeira"  "7057ff" "Boa para quem está começando"
etiqueta "major"         "b60205" "Muda o jeito de usar algo da caixa"
etiqueta "apostila"      "0052cc" "Conteúdo permanente da apostila"
etiqueta "turma-$ANO"    "5319e7" "Trabalho da turma de $ANO"
ENCONTROS=$(json "t.encontros")
for n in $(seq -w 1 "$ENCONTROS"); do etiqueta "encontro-$n" "c5def5" "Trabalho do encontro $n"; done
for s in $(json "t.squads.join(' ')"); do etiqueta "squad-$s" "bfd4f2" "Squad $s"; done

echo "Criando marcos (um por trimestre)…"
marco() { gh api "repos/$REPO/milestones" -f title="$1" -f due_on="$2" -f description="$3" >/dev/null || true; }
for i in $(json "t.trimestres.map((_, i) => i).join(' ')"); do
  NUM=$(json "t.trimestres[$i].numero")
  FIM=$(json "t.trimestres[$i].fim")
  marco "$ANO — ${NUM}º trimestre" "${FIM}T23:59:59Z" "Turma de $ANO, ${NUM}º trimestre"
done

echo "Protegendo a branch main (só na primeira vez; nos anos seguintes ela já existe)…"
gh api "repos/$REPO/rulesets" --method POST --input .github/ruleset-main.json >/dev/null \
  && echo "Proteção criada." \
  || echo "A proteção já existe ou não pôde ser criada pela API. Confira em Settings → Rules → Rulesets (veja docs/GUIA-DO-PROFESSOR.md)."

echo "Pronto."
