---
date: '3'
title: 'Lattice'
graphic: 'lattice'
github: 'https://github.com/subinsk/lattice'
external: ''
tech:
  - C++20
  - Lock-free Ring Buffer
  - HdrHistogram
  - epoll
  - CMake
---

A low-latency **limit-order-book matching engine** with strict price-time priority. A lock-free ring buffer feeds a **zero-allocation hot path**, latencies are measured with HdrHistogram, and correctness is proven against a differential tester.
