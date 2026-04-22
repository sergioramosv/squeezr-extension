import * as vscode from 'vscode'
import { DashboardPanel } from './dashboard'

let dashboardPanel: DashboardPanel | undefined

export function activate(context: vscode.ExtensionContext) {
  context.subscriptions.push(
    vscode.commands.registerCommand('squeezr.openDashboard', () => {
      if (dashboardPanel) {
        dashboardPanel.panel.reveal(vscode.ViewColumn.Beside)
      } else {
        dashboardPanel = new DashboardPanel(context.extensionUri, () => {
          dashboardPanel = undefined
        })
      }
    })
  )

  const statusBarItem = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100)
  statusBarItem.command = 'squeezr.openDashboard'
  statusBarItem.text = '$(zap) Squeezr'
  statusBarItem.tooltip = 'Open Squeezr Dashboard (Ctrl+Shift+S)'
  statusBarItem.show()
  context.subscriptions.push(statusBarItem)
}

export function deactivate() {
  dashboardPanel?.dispose()
}
