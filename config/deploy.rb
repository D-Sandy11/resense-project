# frozen_string_literal: true

require 'mina/rails'
require 'mina/git'

env = ENV['on'] || 'dev'

if env == 'staging'
  set :domain, 'staging-app-org.blunode.in'
  set :branch, ENV['branch'] || 'staging'
elsif env == 'uat'
  set :domain, 'uat-org.blunode.in'
  set :branch, ENV['branch'] || 'uat'
else
  set :domain, 'dev-app-org.blunode.in'
  set :branch, ENV['branch'] || 'dev'
end

set :application_name, 'BluNode Organization Platform'
set :deploy_to, '/home/ubuntu/org/bluenode-org-react'
set :repository, 'git@github.com:Rsense-Technology-Solutions-Pvt-Ltd/blunode-org-react.git'
set :user, 'ubuntu'

set :forward_agent, true

set :shared_files, fetch(:shared_files, []).push('.env', 'vendor', 'vendor/bundle')

task :remote_environment do
  command %{[[ -s $HOME/.nvm/nvm.sh ]] && . $HOME/.nvm/nvm.sh}
end

task :setup do
  command "echo 'Setup completed'"
end

desc 'Deploys the current version to the server.'
task :deploy do
  deploy do
    invoke :'git:clone'
    invoke :'deploy:link_shared_paths'

    command %{nvm use v20.18.1}
    command %{echo 'Installing dependencies...'}
    command %{npm install || (echo 'npm install failed'; exit 1)}

    command %{echo 'Building application...'}
    command %{GENERATE_SOURCEMAP=false npm run build || (echo 'Build failed'; exit 1)}
    command %{echo 'Build completed successfully.'}

    invoke :'deploy:cleanup'

    on :launch do
      in_path(fetch(:current_path)) do
        command "echo 'Launch completed successfully.'"
      end
    end
  end
end