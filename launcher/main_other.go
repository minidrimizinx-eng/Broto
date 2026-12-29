//go:build !windows

package main

// showError e no-op fora do Windows (builds de teste no Linux).
func showError(text string) {}
