module.exports = {
	apps: [
		{
			name: 'with',
			script: 'server.js',
			instances: 4,
			exec_mode: 'cluster',
			autorestart: true,
			watch: false,
			listen_timeout: 5000,
			kill_timeout: 5000,
			max_memory_restart: '400M',
			error_file: null,
			out_file: null,
		},
	],
}
