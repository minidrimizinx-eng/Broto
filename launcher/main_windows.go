//go:build windows

package main

import (
	"unsafe"

	"golang.org/x/sys/windows"
)

var (
	user32            = windows.NewLazySystemDLL("user32.dll")
	procMessageBoxW   = user32.NewProc("MessageBoxW")
)

// showError exibe uma caixa de dialogo nativa do Windows (MB_OK | MB_ICONERROR | MB_SETFOREGROUND).
func showError(text string) {
	t, err1 := windows.UTF16PtrFromString(text)
	c, err2 := windows.UTF16PtrFromString("Broto")
	if err1 != nil || err2 != nil {
		return
	}
	const mbOK = 0x00000000
	const mbIconError = 0x00000010
	const mbSetForeground = 0x00010000
	procMessageBoxW.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(c)), mbOK|mbIconError|mbSetForeground)
}
