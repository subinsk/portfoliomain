---
date: '2'
title: 'CodeCartographer'
graphic: 'codecartographer'
github: 'https://github.com/subinsk/code-cartographer'
external: ''
tech:
  - Python
  - FastAPI
  - Sentence Transformers
  - tree-sitter
  - Qdrant
  - Next.js
---

An agentic codebase assistant that ingests any repository and answers architectural questions with **source-cited explanations**. It uses AST-aware chunking (tree-sitter) and hybrid retrieval — dense embeddings + BM25 + a rerank stage — to map how a codebase actually fits together.
