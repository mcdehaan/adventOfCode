package main

import (
	"fmt"
	"os"
	"strconv"
	"strings"
)

// Instruction represents a direction and value pair
type Instruction struct {
	Direction string
	Value     int
}

func main() {
	result := Solve("Hello, Advent of Code 2025!")
	fmt.Println(result)
}

// Solve is a dummy function that returns a greeting message
func Solve(input string) string {
	return fmt.Sprintf("Day 1 Solution: %s", input)
}

// fileReader reads the contents of a file and returns it as a string
func fileReader(filename string) string {
	data, err := os.ReadFile(filename)
	if err != nil {
		return ""
	}
	return strings.TrimSuffix(string(data), "\n")
}

// parseInput parses a string into a slice of Instructions
func parseInput(input string) []Instruction {
	lines := strings.Split(input, "\r\n")
	result := make([]Instruction, 0, len(lines))

	for _, line := range lines {
		if len(line) < 2 {
			continue
		}
		direction := string(line[0])
		value, err := strconv.Atoi(line[1:])
		if err != nil {
			continue
		}
		result = append(result, Instruction{Direction: direction, Value: value})
	}
	return result
}

// calculate applies instructions to an initial value with wrap-around at 0-99
func calculate(initial int, instructions []Instruction) int {
	result := initial
	for _, instr := range instructions {
		if instr.Direction == "L" {
			result -= instr.Value
		} else if instr.Direction == "R" {
			result += instr.Value
		}
	}
	// Wrap around 0-99 (100 values)
	result = result % 100
	if result < 0 {
		result += 100
	}
	return result
}
