+++
title = "About"
layout = "about"
description = "PhD mathematician turned electrical design engineer, working end to end on sensor processing and digital communication systems."
+++

I'm Joey Reed. I trained as a mathematician — PhD in 2011, specializing in numerical optimization — and now work as an electrical design engineer on sensor processing and digital communication systems.

The path into hardware was practical. Early work included machine-learning methods for chemical sensing. After that, the projects moved into digital communications, and I learned the design flow on the job: analog circuits, PCB schematic and layout, embedded platforms, FPGA design, RF simulation, and board bring-up. Working on a small team in a technically tight area is what taught me to manage that complexity without splitting every layer across a different person.

That span is still the point of the consulting work. Most schedule slips are mismatches between layers: a register that moved, a testbench that never checked the host-visible behavior, or a control app that could not start until the board arrived.

## Capabilities

**System architecture.** Partitioning, interface choices, clocking and reset strategy, and a bring-up plan that names what software can exercise before the full system exists.

**DSP and digital communications.** Baseband processing, modulation and demodulation, and the planning work that sits in front of a communications design: requirements, constraints, and a path from algorithm to implementation.

**FPGA and RTL design (Vivado).** RTL for control, datapath, and board interfaces, integrated in Vivado. The deliverable is a design someone else can rebuild, not a one-off GUI project.

**Verification (cocotb, Verilator, Icarus Verilog).** Self-checking simulation aimed at the behavior host software actually depends on: resets, register side effects, backpressure, and error paths.

**Register and interface flows (PeakRDL, AXI-Lite).** One register description that can feed RTL, documentation, and host headers, so the map does not drift between the FPGA and the software tree.

**Host, embedded, and web control software.** Drivers, scripts, and small control apps used to bring a board up, including prototypes that run against a mock device before hardware is available.

## Work with me

Engagements are usually a focused slice of a larger program: a communications or sensing datapath, a register and software flow, a verification bench, a bring-up app, or the connective work between those pieces. I prefer a written interface, a reproducible build, and a short list of checks that both hardware and software can run.

## Example engagement areas

*Starter copy. Edit or replace these with real, anonymized examples. They are not client case studies.*

**Register map and host headers from RTL.** A team has an AXI-Lite block whose offsets live in a spreadsheet, a header file, and a VHDL package that no longer match. The work is to capture the map in one source, regenerate the software headers, and add a short host-side check that walks every documented register.

**Self-checking simulation before a board spin.** An FPGA block is functionally “working in the lab,” but there is no regression that a second engineer can run. The work is a cocotb bench with a scoreboard for the host-visible interface, runnable under Verilator or Icarus Verilog.

**Control software before hardware arrives.** Firmware and a web UI are blocked on a board that is still in layout. The work is a mock of the register interface so the host app, scripts, and operator flows can be written and reviewed against the same map the RTL will implement.
