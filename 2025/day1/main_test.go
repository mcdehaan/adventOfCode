package main

import (
	"reflect"
	"testing"
)

func TestSolve(t *testing.T) {
	input := "test input"
	expected := "Day 1 Solution: test input"

	result := Solve(input)

	if result != expected {
		t.Errorf("Solve(%q) = %q; want %q", input, result, expected)
	}
}

func TestFileReader(t *testing.T) {
	filename := "testInput.txt"
	expected := "L68\r\nL30\r\nR48\r\nL5\r\nR60\r\nL55\r\nL1\r\nL99\r\nR14\r\nL82"

	result := fileReader(filename)

	if result != expected {
		t.Errorf("fileReader(%q) = %q; want %q", filename, result, expected)
	}
}

func TestParseInput(t *testing.T) {
	input := "L1\r\nL99\r\nR14\r\nL82"
	expected := []Instruction{
		{Direction: "L", Value: 1},
		{Direction: "L", Value: 99},
		{Direction: "R", Value: 14},
		{Direction: "L", Value: 82},
	}

	result := parseInput(input)

	if !reflect.DeepEqual(result, expected) {
		t.Errorf("parseInput(%q) = %v; want %v", input, result, expected)
	}
}

func TestCalculate_LeftReduces(t *testing.T) {
	initial := 5
	instructions := []Instruction{{Direction: "L", Value: 1}}
	expected := 4

	result := calculate(initial, instructions)

	if result != expected {
		t.Errorf("calculate(%d, %v) = %d; want %d", initial, instructions, result, expected)
	}
}

func TestCalculate_RightIncreases(t *testing.T) {
	initial := 5
	instructions := []Instruction{{Direction: "R", Value: 14}}
	expected := 19

	result := calculate(initial, instructions)

	if result != expected {
		t.Errorf("calculate(%d, %v) = %d; want %d", initial, instructions, result, expected)
	}
}

func TestCalculate_WrapsOver99(t *testing.T) {
	initial := 96
	instructions := []Instruction{{Direction: "R", Value: 5}}
	expected := 1

	result := calculate(initial, instructions)

	if result != expected {
		t.Errorf("calculate(%d, %v) = %d; want %d", initial, instructions, result, expected)
	}
}

func TestCalculate_WrapsUnder0(t *testing.T) {
	initial := 1
	instructions := []Instruction{{Direction: "L", Value: 5}}
	expected := 96

	result := calculate(initial, instructions)

	if result != expected {
		t.Errorf("calculate(%d, %v) = %d; want %d", initial, instructions, result, expected)
	}
}
