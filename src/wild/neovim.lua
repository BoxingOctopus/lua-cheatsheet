-- ~/.config/nvim/init.lua, for Neovim 0.11 or later
vim.g.mapleader = " "
vim.opt.number = true
vim.opt.shiftwidth = 2

vim.keymap.set("n", "<leader>w", "<cmd>w<cr>")

vim.api.nvim_create_autocmd("TextYankPost", {
  callback = function() vim.hl.on_yank() end,
})
