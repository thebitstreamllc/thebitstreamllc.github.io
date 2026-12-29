+++
title = "0_peakrdl"
date = 2026-12-28
draft = false
tags = ["PeakRDL", "SystemRDL", "AXI4-Lite", "PYNQ-Z1", "cocotb"]
summary = "PeakRDL generates an AXI4-Lite CSR block from one SystemRDL file for the PYNQ-Z1. The repo includes a cocotb and Verilator simulation, a PYNQ notebook that reaches the registers with MMIO, and Vivado 2025.2 Tcl scripts that recreate the project."
github = "https://github.com/thebitstreamllc/0_peakrdl"
youtube = ""
+++

This is Part 1 of The Bitstream PeakRDL AXI-Lite CSR series on the Digilent PYNQ-Z1 (`xc7z020clg400-1`). [`rdl/csr.rdl`](https://github.com/thebitstreamllc/0_peakrdl/blob/main/rdl/csr.rdl) is the source of truth for a 32-bit register block. PeakRDL-regblock emits the AXI4-Lite RTL; a small wrapper counts button rising edges into `STATUS` and drives LED0–LED3 from `CONTROL`.

The self-checking suite in `hw/sim/` uses cocotb with Verilator. On the board, `overlay/current.xsa` loads with `pynq.Overlay`, and `notebooks/00_peakrdl.ipynb` maps the CSR block at `0x4000_0000` with `pynq.MMIO`. Vivado 2025.2 project Tcl lives under `hw/scripts/` and recreates the design in `hw/build/`.
