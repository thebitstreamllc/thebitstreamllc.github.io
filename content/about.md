+++
title = "About"
layout = "about"
description = "PhD mathematician turned electrical design engineer, working end to end on sensor processing and digital communication systems."
+++

I'm Joey and I've got a pretty interesting career trajectory.  I trained as a mathematician — PhD in 2011, specializing in numerical optimization — and now work as an electrical/firmware engineer focusing on sensor processing and digital communication systems.

Early work included machine-learning methods for chemical sensing. After that, the projects moved into digital communications, and I learned the design flow on the job: analog circuits, PCB schematic and layout, embedded platforms, FPGA design, RF simulation, and board bring-up. 

That span is still the point of the consulting work. Most schedule slips are mismatches between layers: a register that moved, a testbench that never checked the host-visible behavior, or a control app that could not start until the board arrived.

## Capabilities

**System architecture.** Partitioning, interface choices, clocking and reset strategy, and a bring-up plan that names what software can exercise before the full system exists.

**DSP and digital communications.** Baseband processing, modulation and demodulation, and the planning work that sits in front of a communications design: requirements, constraints, and a path from algorithm to implementation.

**FPGA and RTL design.** RTL for control, datapath, and board interfaces. I've worked with Xilinx, Altera, Lattice, and Gowin tools.

**Verification (cocotb, Verilator, Icarus Verilog).** Self-checking simulation aimed at the behavior host software actually depends on: resets, register side effects, backpressure, and error paths.

**Host, embedded, and web control software.** Drivers, scripts, and small control apps used to bring a board up, including prototypes that run against a mock device before hardware is available.

## Work with me

Engagements are usually a focused slice of a larger program: a communications or sensing datapath, a register and software flow, a verification bench, a bring-up app, or the connective work between those pieces. I prefer a written interface, a reproducible build, and a short list of checks that both hardware and software can run.

